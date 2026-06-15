# Quickstart

Groq provides fast inference for open models through a REST API that is
compatible with the OpenAI API format. You can be running your first request
in a few minutes.

## Get an API key

Create a free account at the Groq Console and generate an API key from the API
Keys page. Treat the key like a password: keep it out of source control and out
of client-side code. Set it as an environment variable named `GROQ_API_KEY` so
the SDKs and examples can read it automatically.

## Base URL

All requests go to the base URL `https://api.groq.com/openai/v1`. Because the
surface is OpenAI-compatible, most existing OpenAI client code works by pointing
the client's base URL at this address and using your Groq key.

## Your first request

Send a POST request to the `/chat/completions` endpoint with a model id and a
list of messages. Authenticate with the HTTP header
`Authorization: Bearer $GROQ_API_KEY`. The response contains a list of choices;
the assistant's reply is in `choices[0].message.content`.

```bash
curl https://api.groq.com/openai/v1/chat/completions \
  -H "Authorization: Bearer $GROQ_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "llama-3.3-70b-versatile",
    "messages": [{"role": "user", "content": "Explain RAG in one sentence."}]
  }'
```

## Next steps

After your first call, the common next steps are: stream responses for lower
perceived latency, enable tool use so the model can call your functions, and add
retry logic that respects rate-limit headers.
