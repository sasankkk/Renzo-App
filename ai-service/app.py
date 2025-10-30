from fastapi import FastAPI
from pydantic import BaseModel

class VerifyRequest(BaseModel):
    video_url: str

class VerifyResponse(BaseModel):
    verified: bool
    confidence: float
    reasons: list

app = FastAPI()

@app.get('/health')
def health():
    return {'status': 'ok'}

@app.post('/verify', response_model=VerifyResponse)
def verify(req: VerifyRequest):
    # Placeholder stub: always returns verified False with low confidence
    return VerifyResponse(verified=False, confidence=0.12, reasons=['stub-model'])
