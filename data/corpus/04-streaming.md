# Streaming responses

Streaming sends the model's output token by token as it is generated, instead of
waiting for the full completion. This lowers the time-to-first-token the user
perceives and makes interfaces feel responsive.

## Enabling streaming

Set `"stream": true` in the request body. The API then returns a stream of
server-sent events (SSE) rather than a single JSON object. Each event is a chunk
prefixed with `data: `, and the stream ends with a final `data: [DONE]` line.

## Reading the chunks

Each streamed chunk has the same general shape as a normal response, but the
incremental text arrives in `choices[0].delta.content` instead of
`choices[0].message.content`. Concatenate the `delta.content` fields in order to
reconstruct the full answer. A chunk with an empty delta and a `finish_reason`
marks the end of a choice.

## When to stream

Stream for chat interfaces and long answers where users benefit from seeing
output immediately. For short batch jobs, or when you must parse the entire
response as JSON before acting on it, a non-streaming request is simpler.

## Client support

The official SDKs expose streaming as an async iterator, so you can loop over
chunks directly without parsing SSE by hand. Because the surface is
OpenAI-compatible, OpenAI streaming clients also work against the Groq base URL.
