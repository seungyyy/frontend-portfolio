#!/usr/bin/env bash
# Read-only: is the verify instance worth driving? Exit 0 = yes.
set -uo pipefail
source "$(dirname "$0")/env.sh"
ok=0
fail() { echo "FAIL: $*"; ok=1; }

pid=$(cat "$PIDFILE" 2>/dev/null) || { echo "FAIL: no instance (run launch.sh)"; exit 1; }
kill -0 "$pid" 2>/dev/null || fail "pid $pid is not running"

owner=$(lsof -tiTCP:"$VERIFY_PORT" -sTCP:LISTEN 2>/dev/null | head -1)
ours() { local p=$1; while [ -n "$p" ] && [ "$p" != 1 ] && [ "$p" != 0 ]; do [ "$p" = "$pid" ] && return 0; p=$(ps -o ppid= -p "$p" | tr -d ' '); done; return 1; }
if [ -z "$owner" ]; then fail "nothing listens on $VERIFY_PORT"
elif ! ours "$owner"; then fail "port $VERIFY_PORT is owned by pid $owner, not our instance ($pid) or its children"
fi

body=$(curl -sf "$BASE_URL/" 2>/dev/null || true)
[[ "$body" == *"<title>이승연"* ]] || fail "$BASE_URL/ does not render the portfolio page"

# Is the clone stale vs the working tree? (edits after launch need a relaunch)
stale=$(diff -rq "$REPO/app" "$INSTANCE/app" 2>&1; diff -rq "$REPO/consts" "$INSTANCE/consts" 2>&1; diff -rq "$REPO/public" "$INSTANCE/public" 2>&1)
[ -n "$stale" ] && fail "clone is stale vs working tree; re-run launch.sh:\n$stale"

[ -d "$TOOLS/node_modules/playwright-core" ] || fail "driver missing at $TOOLS (launch.sh installs it)"
[ -d "/Applications/Google Chrome.app" ] || fail "Google Chrome not installed (driver uses channel 'chrome')"

[ $ok = 0 ] && echo "OK $BASE_URL pid $pid"
exit $ok
