import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from app.schemas.chat import ChatRequest, ChatResponse
from app.agents.orchestrator import AgentOrchestrator

load_dotenv(dotenv_path=os.path.join(os.path.dirname(os.path.dirname(__file__)), '.env'))

app = FastAPI(title='Voxa AI API', version='0.1.0')

allowed_origins = [origin for origin in os.getenv('CORS_ALLOWED_ORIGINS', 'http://localhost:5173,http://127.0.0.1:5173').split(',') if origin]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=r'https?://(localhost|127\.0\.0\.1)(:\d+)?$',
    allow_credentials=False,
    allow_methods=['*'],
    allow_headers=['*'],
)

orchestrator = AgentOrchestrator()


@app.get('/api/health')
def health_check() -> dict[str, str]:
    return {'status': 'ok', 'service': 'voxa-ai-backend'}


@app.post('/api/chat', response_model=ChatResponse)
def chat(request: ChatRequest) -> ChatResponse:
    return orchestrator.handle_message(request.message, request.conversation_id, request.user_id)
