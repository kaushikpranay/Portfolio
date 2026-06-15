# Authentication

The Groq API authenticates every request with an API key sent as a bearer
token.

## How to authenticate

Include the header `Authorization: Bearer YOUR_API_KEY` on each request. If the
header is missing or the key is invalid, the API responds with HTTP `401
Unauthorized` and an error body describing the problem.

## Managing API keys

Generate, name, and revoke keys from the API Keys page in the Groq Console. If a
key is ever exposed, revoke it immediately and create a new one. You can hold
multiple keys at once, which is useful for separating environments such as
development, staging, and production.

## Storing keys safely

Never embed an API key in front-end code, mobile apps, or a public repository,
because anyone who reads it can spend against your account. Store the key in an
environment variable or a secrets manager, and read it on the server side only.
The official SDKs read `GROQ_API_KEY` from the environment automatically when no
key is passed explicitly.

## Organizations

Usage and limits are tracked at the account level. Keep production traffic on a
dedicated key so you can revoke or rotate it without disrupting other work.
