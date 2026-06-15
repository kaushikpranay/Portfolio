# Rate limits

Rate limits protect the shared service and are applied per account and per
model. They are measured along several axes: requests per minute (RPM),
requests per day (RPD), tokens per minute (TPM), and tokens per day (TPD).

## Reading your limits

Every response includes rate-limit headers so you can track headroom without
guessing. These include the limit, the amount remaining, and the time until the
window resets for both requests and tokens (for example
`x-ratelimit-remaining-requests` and `x-ratelimit-reset-tokens`). Read them on
each response to back off before you are throttled.

## When you exceed a limit

If you exceed a limit, the API returns HTTP `429 Too Many Requests`. The
response includes a `retry-after` header indicating how many seconds to wait
before retrying. Respect this value rather than retrying immediately.

## Handling limits gracefully

Implement exponential backoff with jitter on `429` responses, and queue or
smooth bursty traffic so you stay under the per-minute ceilings. For token
limits, shorten prompts, cap `max_completion_tokens`, and avoid resending long
context you do not need. Caching answers to repeated questions reduces both
request and token consumption.

## Raising limits

Free-tier limits suit development and small workloads. Higher limits are
available on paid tiers for production traffic.
