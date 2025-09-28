from fastapi import APIRouter, HTTPException, Depends
from app.api.v1.schemas import (
    SummaryRequest, SummaryResponse,
    FlashcardsRequest, FlashcardsResponse,
    QuizRequest, QuizResponse, SummarySection, Flashcard, MCQ
)
from app.services.pipeline import build_corpus_from_context
from app.services.ai_service import get_ai_client

router = APIRouter()

@router.post("/generate-summary", response_model=SummaryResponse)
async def generate_summary(req: SummaryRequest, ai = Depends(get_ai_client)):
    print("generate_summary called")
    mock_summary = SummarySection(
        sourceId="file_001",
        sourceLabel="Introduction to AI",
        bullets=[
            "AI simulates human intelligence in machines",
            "Machine learning is a subset of AI",
            "AI is widely used in modern applications"
        ],
        tldr="AI enables machines to perform tasks that usually require human intelligence."
    )

    return {"success": True, "summaries":[mock_summary]}

    #commenting out for now as summary generation is not implemented in ai_service
    # corpus = await build_corpus_from_context(req.context)
    # if not corpus:
    #     raise HTTPException(status_code=400, detail="Empty context")
    # summaries = await ai.summarize_corpus(corpus)
    # return {"success": True, "summaries": summaries}

@router.post("/generate-flashcards", response_model=FlashcardsResponse)
async def generate_flashcards(req: FlashcardsRequest, ai = Depends(get_ai_client)):
    print("generate-flashcards called")
    flashcards = [
        Flashcard(
            id=str(123),
            q="What is the capital of France?",
            a="Paris",
            sourceLabel="Geography 101",
            known=False
        ),
        Flashcard(
            id=str(456),
            q="What does CPU stand for?",
            a="Central Processing Unit",
            sourceLabel="Computer Science Basics",
            known=True
        )
    ]
    return {"success": True, "flashcards": flashcards}

    #commenting out for now as flashcard generation is not implemented in ai_service
    # corpus = await build_corpus_from_context(req.context)
    # if not corpus:
    #     raise HTTPException(status_code=400, detail="Empty context")
    # cards = await ai.flashcards_from_corpus(corpus)
    # return {"success": True, "flashcards": cards}

@router.post("/generate-quiz", response_model=QuizResponse)
async def generate_quiz(req: QuizRequest, ai = Depends(get_ai_client)):
    print("generate-quiz called")
    quiz=[
        MCQ(
            id="q1",
            question="What is the time complexity of binary search?",
            options=["O(n)", "O(log n)", "O(n log n)", "O(1)"],
            correctIndex=1,
            topic="Algorithms"
        ),
        MCQ(
            id="q2",
            question="Which HTTP method is idempotent?",
            options=["POST", "PATCH", "PUT", "DELETE"],
            correctIndex=2,
            topic="Web Development"
        ),
        MCQ(
            id="q3",
            question="What keyword is used to create a function in Python?",
            options=["function", "fun", "def", "lambda"],
            correctIndex=2,
            topic="Python Basics"
        )
    ]
    return {"success": True, "quiz": quiz}
    
    #commenting out for now as quiz generation is not implemented in ai_service
    # corpus = await build_corpus_from_context(req.context)
    # if not corpus:
    #     raise HTTPException(status_code=400, detail="Empty context")
    # quiz = await ai.quiz_from_corpus(corpus, difficulty=req.difficulty)
    # return {"success": True, "quiz": quiz}
