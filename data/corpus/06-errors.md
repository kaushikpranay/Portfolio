# Errors and troubleshooting

The API uses conventional HTTP status codes and returns a structured JSON error
body so failures are easy to handle programmatically.

## Error response shape

Errors come back as an object with an `error` field containing a human-readable
`message`, a `type`, and often a `code`. Log the `message` and `type` when a
request fails — they usually point directly at the cause.

## Common status codes

- `400 Bad Request` — the request was malformed, for example an unknown
  parameter, a bad value, or a context window that was exceeded.
- `401 Unauthorized` — the API key is missing, malformed, or revoked.
- `404 Not Found` — the model id does not exist or is no longer available.
- `422 Unprocessable Entity` — the request was understood but a field failed
  validation.
- `429 Too Many Requests` — a rate limit was hit; wait and retry per
  `retry-after`.
- `500` / `503` — a transient server-side or capacity error; retry with backoff.

## Retry strategy

Retry only idempotent failures: `429` and `5xx`. Use exponential backoff with
jitter and a capped number of attempts. Do not retry `400`, `401`, or `404`,
because the same request will fail again — fix the request or the key instead.

## Failover

For higher availability, route to a secondary model or provider when the primary
returns repeated `5xx` or `429` errors. This keeps a service responsive during a
provider incident or a rate-limit spike.
