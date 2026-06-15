# Audio: speech-to-text and text-to-speech

Beyond chat, the API offers speech-to-text transcription and text-to-speech
synthesis.

## Transcription (speech-to-text)

The `/audio/transcriptions` endpoint converts an audio file into text using a
Whisper-family model such as `whisper-large-v3`. Send the audio file together
with the model id as multipart form data. The response contains the transcribed
`text`. Use it for captions, voice input, and indexing spoken content for
search.

## Translation

A related `/audio/translations` endpoint transcribes non-English speech and
returns the text translated into English in a single step.

## Text-to-speech

The `/audio/speech` endpoint synthesizes spoken audio from input text. Provide a
text-to-speech model id, the input text, and a voice; the response is an audio
stream you can play or save. Use it to read answers aloud in voice interfaces.

## Practical notes

Audio files have a maximum size, so split long recordings into segments before
transcribing. As with all endpoints, audio requests count against your rate
limits and are billed by usage.
