import os
from typing import Any

import httpx


class OpenAIService:
    def __init__(self) -> None:
        self.api_key = os.getenv('OPENAI_API_KEY')
        self.base_url = 'https://api.openai.com/v1'

    def generate_response(self, prompt: str) -> str:
        if not self.api_key:
            return (
                'OpenAI is not configured yet. The assistant is using a fallback response while the API key is being set up.'
            )

        try:
            response = httpx.post(
                f'{self.base_url}/chat/completions',
                headers={
                    'Authorization': f'Bearer {self.api_key}',
                    'Content-Type': 'application/json'
                },
                json={
                    'model': 'gpt-4o-mini',
                    'messages': [{'role': 'system', 'content': 'You are Voxa AI, a helpful voice assistant.'}, {'role': 'user', 'content': prompt}],
                    'temperature': 0.7,
                    'max_tokens': 250
                },
                timeout=20.0,
            )
            response.raise_for_status()
            payload: dict[str, Any] = response.json()
            return payload['choices'][0]['message']['content'].strip()
        except Exception:
            return 'The AI service is currently unavailable. Please try again shortly.'
