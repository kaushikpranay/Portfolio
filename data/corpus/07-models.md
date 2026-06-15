# Models

Groq serves a range of open models for chat, reasoning, audio, and more. You
select a model by passing its id in the `model` field of a request.

## Listing available models

Call the `GET /models` endpoint to retrieve the current list of model ids your
account can use. Because the lineup changes as new models are added and older
ones are retired, query this endpoint (or check the Models page in the Console)
rather than hard-coding a list that can go stale.

## Choosing a model

Match the model to the job. Larger general-purpose models such as the Llama 3.3
70B class give the strongest reasoning and instruction-following, while smaller
"instant" models trade some quality for lower latency and cost — a good fit for
classification, routing, and high-volume calls. Pick the smallest model that
meets your quality bar.

## Context window

Each model has a maximum context length covering the prompt plus the generated
completion. If a request exceeds it, the API returns a `400` error. Trim
retrieved context and conversation history to stay within the window.

## Deprecation

Models are occasionally deprecated and removed. When a model id stops resolving
you will see a `404`. Keep the model id configurable so you can switch without a
code change, and prefer querying `/models` to discover a current replacement.
