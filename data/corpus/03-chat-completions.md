# Chat Completions

The Chat Completions endpoint is the primary way to generate text. Send a POST
request to `/chat/completions` with a model and a list of messages.

## Messages

The `messages` array is an ordered conversation. Each message has a `role` and
`content`. The `system` role sets behavior and instructions, the `user` role
carries the end user's input, and the `assistant` role holds the model's prior
replies. Include previous turns in the array to give the model conversational
memory, since the API itself is stateless and does not remember past requests.

## Common parameters

- `model` — the model id to run, for example `llama-3.3-70b-versatile`.
- `temperature` — controls randomness from 0 to 2; lower is more deterministic.
- `max_completion_tokens` — caps how many tokens the model may generate.
- `top_p` — nucleus sampling as an alternative to temperature.
- `stop` — one or more strings that halt generation when produced.
- `seed` — request best-effort reproducible sampling for the same inputs.

## Response shape

The response includes a `choices` array. The generated text is in
`choices[0].message.content`, and `choices[0].finish_reason` explains why
generation stopped (`stop` for a natural end, `length` when the token cap was
hit). A `usage` object reports `prompt_tokens`, `completion_tokens`, and
`total_tokens` for the request.

## JSON output

To force valid JSON, set `response_format` to `{ "type": "json_object" }` and
instruct the model in the prompt to produce JSON. This is the reliable way to
get machine-parseable output instead of prose.
