# Tool use (function calling)

Tool use lets a model call functions you define, so it can fetch data or take
actions instead of only producing text. This is the foundation of agentic
workflows.

## Defining tools

Pass a `tools` array in the request. Each tool describes a function with a
`name`, a `description`, and a JSON Schema `parameters` object. Clear names and
descriptions matter: the model decides whether and how to call a tool based on
them.

## How a tool call works

1. You send the user message together with your `tools`.
2. If the model decides a tool is needed, the response contains `tool_calls`
   with the chosen function name and JSON `arguments`, and `finish_reason` is
   `tool_calls`.
3. Your code runs the function and appends the result as a message with the
   `tool` role, referencing the originating `tool_call_id`.
4. You call the API again with the updated message list so the model can use the
   result to produce a final answer.

## Controlling tool selection

The `tool_choice` parameter controls behavior: `auto` lets the model decide,
`none` forbids tool calls, and naming a specific function forces that call. Use
`none` when you want a plain text answer and `auto` for general agents.

## Validating arguments

The model returns `arguments` as a JSON string. Parse and validate it against
your schema before executing, and never pass model-supplied arguments to a
sensitive operation without checks.
