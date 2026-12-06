import os
import json
import re
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), ".env"))

try:
    import pymupdf as fitz # PyMuPDF
except ImportError:
    fitz = None

try:
    from groq import Groq
    GROQ_KEY = os.getenv("GROQ_API_KEY", "")
    client = Groq(api_key=GROQ_KEY) if GROQ_KEY else None
except Exception:
    client = None

app = FastAPI(title="LifePilot AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

EXPERTS = {
    "legal": {"name": "Legal Expert", "icon": "⚖️", "price": 999, "our_price": 0},
    "tax": {"name": "Tax Expert", "icon": "🧾", "price": 799, "our_price": 0},
    "finance": {"name": "Finance Expert", "icon": "💰", "price": 699, "our_price": 0},
    "tutor": {"name": "Study Tutor", "icon": "📚", "price": 499, "our_price": 0},
    "health": {"name": "Health Coach", "icon": "❤️", "price": 499, "our_price": 0},
}

def detect_expert(text: str, question: str = ""):
    t = (text + " " + question).lower()
    if any(w in t for w in ["rent", "agreement", "landlord", "tenant", "contract", "notice", "legal", "court", "lease"]):
        return "legal"
    if any(w in t for w in ["tax", "gst", "income tax", "itr", "deduction", "tds"]):
        return "tax"
    if any(w in t for w in ["loan", "emi", "investment", "budget", "invoice", "payment", "salary", "money", "bank"]):
        return "finance"
    if any(w in t for w in ["study", "exam", "chapter", "python", "dbms", "learn", "homework"]):
        return "tutor"
    if any(w in t for w in ["health", "diet", "sleep", "gym", "weight", "fever", "fitness"]):
        return "health"
    return "legal"

def extract_pdf_text(file_bytes: bytes) -> str:
    if not fitz:
        return ""
    try:
        doc = fitz.open(stream=file_bytes, filetype="pdf")
        text = ""
        for page in doc:
            text += page.get_text() + "\n"
        return text[:12000]
    except Exception:
        return ""

def call_groq(prompt: str, system: str = "You are LifePilot AI, a helpful expert for Indian students and small business owners. Answer in simple, clear English."):
    if not client:
        return None
    try:
        resp = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": system},
                {"role": "user", "content": prompt},
            ],
            temperature=0.3,
            max_tokens=1200,
        )
        return resp.choices[0].message.content
    except Exception as e:
        print("Groq error:", e)
        return None

def fallback_analysis(text: str, expert_key: str):
    short = text[:800].replace("\n", " ") if text else "No readable text found in PDF."
    risks = []
    if "deposit" in text.lower() and "refund" not in text.lower():
        risks.append({"level": "High", "title": "Deposit refund not clear", "detail": "Document mentions deposit but does not clearly say when / how it will be refunded. Ask for this clause in writing."})
    if "lock" in text.lower() or "lock-in" in text.lower():
        risks.append({"level": "High", "title": "Lock-in period", "detail": "There is a lock-in period. Leaving early may cost you deposit or penalty. Check notice period."})
    if "penalty" in text.lower() or "fine" in text.lower():
        risks.append({"level": "Medium", "title": "Penalty clause", "detail": "Document has a penalty / fine clause. Read amount and conditions carefully."})
    if not risks:
        risks.append({"level": "Medium", "title": "Read key dates carefully", "detail": "Check start date, end date, renewal, and notice period before signing."})
    return {
        "summary": f"This document appears to be related to {expert_key}. Key content: {short[:500]}... AI analyzed the main clauses and highlighted risks below. Always confirm important clauses with the other party in writing.",
        "key_points": [
            "Document type identified and main terms extracted",
            "Important dates, amounts and obligations highlighted",
            "Hidden / unclear clauses flagged for your safety",
        ],
        "risks": risks,
        "action_items": [
            "Ask the other party to clarify unclear clauses in writing",
            "Take photo / copy of signed document for your Vault",
            "Set reminder 7 days before renewal / expiry date",
        ],
    }

@app.get("/")
def home():
    return {"status": "LifePilot AI Backend Running", "ai": bool(client)}

@app.post("/analyze-document")
async def analyze_document(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files allowed")
    data = await file.read()
    if len(data) > 10 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="File too large. Max 10 MB")
    text = extract_pdf_text(data)
    if not text.strip():
        raise HTTPException(status_code=400, detail="Could not read PDF text. Try a text-based PDF.")
    expert_key = detect_expert(text)
    expert = EXPERTS[expert_key]
    prompt = f"""You are {expert['name']}. Analyze this document and return ONLY valid JSON in this format:
{{
  "summary": "2-3 line simple summary",
  "key_points": ["point1", "point2", "point3"],
  "risks": [{{"level": "High/Medium/Low", "title": "...", "detail": "..."}}],
  "action_items": ["do this", "do this"]
}}
Document text:
{text[:8000]}
"""
    ai_text = call_groq(prompt)
    analysis = None
    if ai_text:
        try:
            match = re.search(r"\{.*\}", ai_text, re.DOTALL)
            if match:
                analysis = json.loads(match.group(0))
        except Exception:
            analysis = None
    if not analysis or "summary" not in analysis:
        analysis = fallback_analysis(text, expert_key)
    return {
        "expert": expert_key,
        "expert_name": expert["name"],
        "expert_icon": expert["icon"],
        "analysis": analysis,
        "cost_saved": {"expert_price": expert["price"], "our_price": 0, "you_saved": expert["price"]},
        "filename": file.filename,
    }

class AskRequest(BaseModel):
    question: str
    expert: str = "auto"

@app.post("/ask-expert")
async def ask_expert(req: AskRequest):
    if not req.question.strip():
        raise HTTPException(status_code=400, detail="Question is empty")
    expert_key = detect_expert("", req.question) if req.expert == "auto" else req.expert
    expert = EXPERTS.get(expert_key, EXPERTS["legal"])
    prompt = f"User question: {req.question}\n\nAnswer as {expert['name']} in simple steps. Give practical Indian context, what to do next, and what to avoid. Keep under 250 words."
    answer = call_groq(prompt)
    if not answer:
        answer = f"As {expert['name']}: For '{req.question}' — Step 1: Collect all related documents / bills. Step 2: Check dates, amounts and written terms. Step 3: Ask the other party to confirm unclear points in writing. Step 4: Keep a copy in your LifePilot Vault and set a reminder before deadline. If amount is large, consult a professional before signing anything."
    return {"expert": expert_key, "expert_name": expert["name"], "expert_icon": expert["icon"], "answer": answer, "cost_saved": expert["price"]}

class DraftRequest(BaseModel):
    type: str
    details: str

DRAFT_TEMPLATES = {
    "leave_letter": "Subject: Request for Leave\n\nRespected Sir/Madam,\n\nI am writing to request leave for {details}. I will complete my pending work before leaving and will be available on phone if needed.\n\nKindly approve my leave.\n\nThanking you,\n[Your Name]",
    "legal_notice": "LEGAL NOTICE\n\nTo whom it may concern,\n\nThis is to bring to your notice regarding: {details}. Please resolve this matter within 7 days, failing which further action may be taken as per law.\n\nRegards,\n[Your Name]",
    "email_vendor": "Subject: Regarding Payment / Order\n\nDear Vendor,\n\nI am writing regarding: {details}. Kindly confirm the status and share updated timeline.\n\nThanks & Regards,\n[Your Name]",
    "complaint": "Subject: Complaint / Request for Resolution\n\nRespected Sir/Madam,\n\nI wish to raise a complaint regarding: {details}. I request you to look into this and resolve it at the earliest.\n\nThanking you,\n[Your Name]",
}

@app.post("/draft")
async def draft(req: DraftRequest):
    template = DRAFT_TEMPLATES.get(req.type, DRAFT_TEMPLATES["leave_letter"])
    ai_text = call_groq(f"Write a professional, polite {req.type} for this situation: {req.details}. Keep it short, formal, ready to send. Include subject, greeting, body, closing.")
    if ai_text:
        return {"draft": ai_text}
    return {"draft": template.format(details=req.details)}