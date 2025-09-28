SUMMARY_PROMPT = """
You are an assistant that returns STRICT JSON (no prose). Produce an array of:
[{{
 "sourceId": "src-1",
 "sourceLabel": "Readable title",
 "tldr": "One concise sentence.",
 "bullets": ["bullet 1","bullet 2","bullet 3"]
}}]

Corpus:
{corpus}
"""

FLASHCARDS_PROMPT = """
Return STRICT JSON array of flashcards:
[{{
 "id": "card-uuid",
 "q": "Question?",
 "a": "Answer.",
 "sourceLabel": "Source name"
}}]
Use concise Q/A pairs from the corpus:

{corpus}
"""

QUIZ_PROMPT = """
Return STRICT JSON array of MCQs with exactly 4 options:
[{{
 "id":"q-uuid",
 "question":"...",
 "options":["A","B","C","D"],
 "correctIndex": 0,
 "topic":"Short topic"
}}]
Difficulty: {difficulty}

Corpus:
{corpus}
"""
