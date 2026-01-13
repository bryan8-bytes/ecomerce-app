# CSRF & Session curl reproduction

This document shows how to reproduce the 419 Page Expired caused by CSRF token/session mismatch and how to perform requests in curl that succeed.

Prereqs:
- php artisan serve is running on http://127.0.0.1:8000
- This example uses /tmp/cookies.txt as cookie jar

Failing sequence (will produce 419):

1. GET the login page and save cookies

```bash
curl -s -c /tmp/cookies.txt http://127.0.0.1:8000/login -o /tmp/login.html
```

2. POST login without sending the correct CSRF header (missing/incorrect header) — this will result in a 419 response

```bash
curl -i -b /tmp/cookies.txt -X POST http://127.0.0.1:8000/login \
  -d 'email=client@example.test' -d 'password=password' -d 'remember=0'
```

Working sequence (will login and allow PATCH profile):

Option A — manual curl steps (quick):

1. GET login (save cookies and meta csrf-token)

```bash
curl -s -c /tmp/cookies.txt http://127.0.0.1:8000/login -o /tmp/login.html
CSRF_META=$(grep "meta name=\"csrf-token\"" /tmp/login.html | sed -E 's/.*content="([^"]+)".*/\1/')
```

2. POST login using same cookie jar and adding `X-CSRF-TOKEN` with the meta token

```bash
curl -i -b /tmp/cookies.txt -c /tmp/cookies.txt -X POST http://127.0.0.1:8000/login \
  -H "X-CSRF-TOKEN: $CSRF_META" -H "X-Requested-With: XMLHttpRequest" \
  -d 'email=client@example.test' -d 'password=password' -d 'remember=0'
```

3. PATCH profile using the same cookie jar and CSRF header

```bash
curl -i -b /tmp/cookies.txt -c /tmp/cookies.txt -X PATCH http://127.0.0.1:8000/profile \
  -H "X-CSRF-TOKEN: $CSRF_META" -H "X-Requested-With: XMLHttpRequest" \
  -d 'name=Client User Updated' -d 'email=client@example.test'
```

Option B — run the reproducible script (recommended):

```bash
# runs the failing and the successful sequences and checks status codes
bash scripts/repro_csrf.sh
```

Notes:
- If you prefer to use the `XSRF-TOKEN` cookie value as header, be sure to URL-decode it before sending it as `X-XSRF-TOKEN`.
- Always reuse the same cookie jar with `-b` and `-c` so Laravel's session matches the token value.
- The script expects the server on `http://127.0.0.1:8000`, or set `BASE_URL` environment variable to override.
