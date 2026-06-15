# OpenAI compatibility

The Groq API implements the OpenAI Chat Completions interface, so existing
OpenAI client code can run on Groq with minimal changes.

## Migrating an existing app

To move an OpenAI integration to Groq, change two things: point the client's
base URL to `https://api.groq.com/openai/v1`, and supply your Groq API key
instead of the OpenAI key. Then set `model` to a Groq model id. The request and
response shapes for chat completions stay the same.

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://api.groq.com/openai/v1",
    api_key=os.environ["GROQ_API_KEY"],
)
resp = client.chat.completions.create(
    model="llama-3.3-70b-versatile",
    messages=[{"role": "user", "content": "Hello"}],
)
```

## What carries over

Core features behave the same: the `messages` format, `temperature` and the
other sampling parameters, streaming via `stream: true`, tool use through
`tools` and `tool_choice`, and JSON output via `response_format`.

## What differs

The available `model` ids are Groq's, not OpenAI's, so update them. Provider-
specific extensions, exact rate-limit numbers, and some newer or niche endpoints
may differ. When in doubt, test the specific feature you depend on rather than
assuming identical behavior.

## Official SDKs

Groq also publishes its own Python and JavaScript SDKs. They mirror the same
concepts and read `GROQ_API_KEY` from the environment by default.
