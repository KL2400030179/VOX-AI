from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1)
    conversation_id: str | None = None
    user_id: str | None = None


class ChatResponse(BaseModel):
    reply: str
    detected_intent: str
    tool_used: str | None = None
