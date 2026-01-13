#!/usr/bin/env bash
set -euo pipefail

JAR="/tmp/csrf_curl_jar.$$"
TMP_LOGIN="/tmp/login.$$"
BASE="${BASE_URL:-http://127.0.0.1:8000}"

cleanup() {
  rm -f "$JAR" "$TMP_LOGIN"
}
trap cleanup EXIT

printf "Using base URL: %s\n" "$BASE"

printf "\n1) GET /login (save cookies and meta CSRF)\n"
curl -s -c "$JAR" "$BASE/login" -o "$TMP_LOGIN"
CSRF_META=$(grep 'meta name="csrf-token"' "$TMP_LOGIN" | sed -E 's/.*content="([^"]+)".*/\1/')
if [[ -z "$CSRF_META" ]]; then
  echo "ERROR: no meta csrf-token found in $TMP_LOGIN"
  exit 2
fi
printf "CSRF meta token: %s\n" "$CSRF_META"

printf "\n2) Failing POST /login without CSRF header (expected 419)\n"
STATUS_FAIL=$(curl -s -o /dev/null -w "%{http_code}" -b "$JAR" -X POST "$BASE/login" \
  -d 'email=client@example.test' -d 'password=password' -d 'remember=0')
echo "HTTP status: $STATUS_FAIL"

printf "\n3) Successful POST /login with X-CSRF-TOKEN header (expected 302 or 200)\n"
STATUS_LOGIN=$(curl -s -o /dev/null -w "%{http_code}" -b "$JAR" -c "$JAR" -X POST "$BASE/login" \
  -H "X-CSRF-TOKEN: $CSRF_META" -H "X-Requested-With: XMLHttpRequest" \
  -d 'email=client@example.test' -d 'password=password' -d 'remember=0')
echo "HTTP status: $STATUS_LOGIN"

if [[ "$STATUS_LOGIN" != "302" && "$STATUS_LOGIN" != "200" ]]; then
  echo "Login step did not return expected success status (302/200). Aborting."
  exit 3
fi

printf "\n4) PATCH /profile with same cookie jar and CSRF header (expected 302)\n"
STATUS_PATCH=$(curl -s -o /dev/null -w "%{http_code}" -b "$JAR" -c "$JAR" -X PATCH "$BASE/profile" \
  -H "X-CSRF-TOKEN: $CSRF_META" -H "X-Requested-With: XMLHttpRequest" \
  -d 'name=Client User Updated' -d 'email=client@example.test')
echo "HTTP status: $STATUS_PATCH"

if [[ "$STATUS_PATCH" != "302" && "$STATUS_PATCH" != "200" ]]; then
  echo "PATCH step did not return expected success status (302/200)." >&2
  exit 4
fi

printf "\nSuccess: login and profile PATCH completed with preserved session and CSRF token.\n"
exit 0
