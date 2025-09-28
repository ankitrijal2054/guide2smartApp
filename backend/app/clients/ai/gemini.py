import json, uuid
from typing import List

import google.generativeai as genai
from app.clients.ai.base import AIProvider
from app.clients.ai.prompts import SUMMARY_PROMPT, FLASHCARDS_PROMPT, QUIZ_PROMPT

class GeminiProvider(AIProvider):
    def __init__(self, api_key: str | None, model: str):
        self.enabled = bool(api_key)
        self.model_name = model
        self.model = None
        if self.enabled:
            genai.configure(api_key=api_key)
            self.model = genai.GenerativeModel(model)

    async def summarize_corpus(self, corpus: list) -> List[dict]:
        if not self.enabled:
            return [_mock_summary(c) for c in corpus]
        prompt = SUMMARY_PROMPT.format(corpus=_render_corpus(corpus))
        text = await self._gen(prompt)
        return _parse_json_array(text, [_fallback_summary(corpus)])

    async def flashcards_from_corpus(self, corpus: list) -> List[dict]:
        if not self.enabled:
            return [_mock_card(c) for c in corpus[:3]]
        prompt = FLASHCARDS_PROMPT.format(corpus=_render_corpus(corpus))
        text = await self._gen(prompt)
        return _parse_json_array(text, [_fallback_card()])

    async def quiz_from_corpus(self, corpus: list, difficulty: str) -> List[dict]:
        if not self.enabled:
            return [_mock_mcq()]
        prompt = QUIZ_PROMPT.format(corpus=_render_corpus(corpus), difficulty=difficulty)
        text = await self._gen(prompt)
        return _parse_json_array(text, [_fallback_mcq()])

    async def _gen(self, prompt: str) -> str:
        result = await self.model.generate_content_async(prompt)
        return result.text or ""

def _render_corpus(corpus: list) -> str:
    parts = []
    for c in corpus:
        txt = (c.get("text") or "")[:6000]
        parts.append(f"[{c.get('sourceId')}|{c.get('sourceLabel')}]\n{txt}")
    return "\n\n".join(parts)

def _parse_json_array(text: str, fallback: list) -> list:
    try:
        data = json.loads(text)
        return data if isinstance(data, list) else fallback
    except Exception:
        return fallback

# ---- Dev fallbacks ----
def _mock_summary(c: dict) -> dict:
    return {
        "sourceId": c.get("sourceId", "src"),
        "sourceLabel": c.get("sourceLabel", "Source"),
        "tldr": "TL;DR not available (no API key).",
        "bullets": ["Set GOOGLE_API_KEY to enable Gemini responses."]
    }

def _mock_card(c: dict) -> dict:
    return {
        "id": str(uuid.uuid4()),
        "q": f"Sample question from {c.get('sourceLabel','Source')}?",
        "a": "Sample answer.",
        "sourceLabel": c.get("sourceLabel","Source")
    }

def _mock_mcq() -> dict:
    return {
        "id": str(uuid.uuid4()),
        "question": "Sample question?",
        "options": ["A","B","C","D"],
        "correctIndex": 0,
        "topic": "Sample"
    }

def _fallback_summary(corpus: list) -> dict:
    joined = " ".join([(c.get("text") or "")[:100] for c in corpus])[:300]
    return {
        "sourceId": "combined",
        "sourceLabel": "Combined Sources",
        "tldr": joined or "No content provided.",
        "bullets": []
    }

def _fallback_card() -> dict:
    return {
        "id": str(uuid.uuid4()),
        "q": "Could not parse flashcards JSON.",
        "a": "Check prompt or provider formatting.",
        "sourceLabel": "System"
    }

def _fallback_mcq() -> dict:
    return {
        "id": str(uuid.uuid4()),
        "question": "Could not parse MCQ JSON.",
        "options": ["—","—","—","—"],
        "correctIndex": 0,
        "topic": "System"
    }
