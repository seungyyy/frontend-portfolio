#!/usr/bin/env bash
# Clone the current working tree and start an isolated `next dev` on $VERIFY_PORT.
# Re-running restarts the instance with a fresh clone (picks up your latest edits).
set -euo pipefail
source "$(dirname "$0")/env.sh"
mkdir -p "$VERIFY_ROOT" "$EVIDENCE_ROOT"

# Stop our own previous instance, if any.
"$(dirname "$0")/cleanup.sh" --quiet

if owner=$(lsof -tiTCP:"$VERIFY_PORT" -sTCP:LISTEN 2>/dev/null); then
  echo "ERROR: port $VERIFY_PORT is held by pid $owner, which this skill did not start. Pick another: VERIFY_PORT=31xx $0" >&2
  exit 1
fi

# Driver: playwright-core against the installed Google Chrome (no browser download).
if [ ! -d "$TOOLS/node_modules/playwright-core" ]; then
  mkdir -p "$TOOLS"
  (cd "$TOOLS" && npm init -y >/dev/null && npm i --silent playwright-core@1.49.1)
fi

# Next 16 allows one `next dev` per directory, and the user may already run one in the repo.
# So run from a copy-on-write clone (cp -c, ~4s, no extra disk) instead of the repo itself.
rm -rf "$INSTANCE"; mkdir -p "$INSTANCE"
(cd "$REPO" && ls -A | grep -v -E "$CLONE_EXCLUDE" | while read -r e; do cp -Rc "$e" "$INSTANCE/"; done)
git -C "$REPO" rev-parse --short HEAD > "$INSTANCE/.verify-source" 2>/dev/null || true

cd "$INSTANCE"
nohup ./node_modules/.bin/next dev -p "$VERIFY_PORT" > "$LOGFILE" 2>&1 &
echo $! > "$PIDFILE"   # the `next dev` process itself; it forks next-server
cd "$REPO"

# Ready = the page renders with its real <title>, not just "port open".
for _ in $(seq 1 60); do
  if grep -q "⨯" "$LOGFILE"; then echo "ERROR: next dev failed:" >&2; cat "$LOGFILE" >&2; exit 1; fi
  body=$(curl -sf "$BASE_URL/" 2>/dev/null || true)   # no pipe: grep -q + pipefail = false negative
  if [[ "$body" == *"<title>이승연"* ]]; then
    echo "READY $BASE_URL (pid $(cat "$PIDFILE"), clone of $(cat "$INSTANCE/.verify-source" 2>/dev/null) + working tree)"
    exit 0
  fi
  sleep 1
done
echo "ERROR: not ready after 60s. Log: $LOGFILE" >&2; exit 1
