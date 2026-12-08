#!/usr/bin/env bash
# Stop the instance this skill started and delete its clone. Never touches evidence,
# and never kills by name (the user's own `next dev` on :3000 must survive).
set -uo pipefail
source "$(dirname "$0")/env.sh"
quiet=${1:-}

tree() { local c; for c in $(pgrep -P "$1"); do tree "$c"; done; echo "$1"; }  # descendants first
if pid=$(cat "$PIDFILE" 2>/dev/null); then
  kill $(tree "$pid") 2>/dev/null   # next dev forks next-server (and workers)
  for _ in 1 2 3 4 5; do kill -0 "$pid" 2>/dev/null || break; sleep 1; done
  kill -9 "$pid" 2>/dev/null
  rm -f "$PIDFILE"
  [ -z "$quiet" ] && echo "stopped pid $pid"
fi
rm -rf "$INSTANCE" "$LOGFILE"
[ -z "$quiet" ] && echo "removed $INSTANCE; evidence kept in $EVIDENCE_ROOT"
exit 0
