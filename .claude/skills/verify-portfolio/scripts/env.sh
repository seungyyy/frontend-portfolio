# Shared paths for the verify-portfolio scripts. Sourced, not executed.
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
VERIFY_ROOT="${VERIFY_ROOT:-$HOME/.cache/verify-portfolio}"
VERIFY_PORT="${VERIFY_PORT:-3107}"
INSTANCE="$VERIFY_ROOT/instance-$VERIFY_PORT"   # APFS clone of the working tree
PIDFILE="$VERIFY_ROOT/instance-$VERIFY_PORT.pid"
LOGFILE="$VERIFY_ROOT/instance-$VERIFY_PORT.log"
TOOLS="$VERIFY_ROOT/tools"                      # playwright-core lives here, never in the repo
EVIDENCE_ROOT="$VERIFY_ROOT/evidence"           # survives cleanup
BASE_URL="http://localhost:$VERIFY_PORT"
# Top-level entries never copied into the clone.
CLONE_EXCLUDE='^(\.next|\.git)$'
