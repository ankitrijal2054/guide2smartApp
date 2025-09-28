from typing import List, Literal, Optional
from pydantic import BaseModel, Field

# ==== Core (mirror frontend) ====

class UploadedFile(BaseModel):
    id: str
    name: str
    type: Literal["pdf", "docx", "txt"]
    size: int
    preview: Optional[str] = None

class StudyContext(BaseModel):
    text: Optional[str] = None
    files: List[UploadedFile] = Field(default_factory=list)

class SummarySection(BaseModel):
    sourceId: str
    sourceLabel: str
    bullets: List[str]
    tldr: str

class Flashcard(BaseModel):
    id: str
    q: str
    a: str
    sourceLabel: str
    known: Optional[bool] = False

class MCQ(BaseModel):
    id: str
    question: str
    options: List[str]
    correctIndex: int
    topic: str

QuizDifficulty = Literal["easy", "medium", "hard"]

# ==== Wrappers ====

class UploadFilesResponse(BaseModel):
    success: bool
    files: List[UploadedFile]

class SummaryRequest(BaseModel):
    context: StudyContext

class SummaryResponse(BaseModel):
    success: bool
    summaries: List[SummarySection]

class FlashcardsRequest(BaseModel):
    context: StudyContext

class FlashcardsResponse(BaseModel):
    success: bool
    flashcards: List[Flashcard]

class QuizRequest(BaseModel):
    context: StudyContext
    difficulty: QuizDifficulty = "medium"

class QuizResponse(BaseModel):
    success: bool
    quiz: List[MCQ]
