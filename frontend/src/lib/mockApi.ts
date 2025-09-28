/**
 * Mock API functions for simulating AI-powered study tools
 * These will be replaced with actual FastAPI backend calls later
 */

import type { StudyContext, SummarySection, Flashcard, MCQ } from '@/types';

// Utility function to create delay for realistic API simulation
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Extract topics from study context for content generation
const pickTopics = (ctx: StudyContext): string[] => {
  if (ctx.files.length) {
    return ctx.files.map(f => f.name.replace(/\.(pdf|docx|txt)$/i, ''));
  }
  if (ctx.text) {
    // Extract potential topics from text (simplified)
    const words = ctx.text.split(' ').filter(word => word.length > 3);
    return words.slice(0, 3).map(word => word.charAt(0).toUpperCase() + word.slice(1));
  }
  return ['Sample Topic'];
};

/**
 * Generate AI-powered summaries from study materials
 */
export async function summarize(ctx: StudyContext): Promise<SummarySection[]> {
  await sleep(1200);
  
  const topics = pickTopics(ctx);
  
  return topics.map((topic, index) => ({
    sourceId: `src-${index}`,
    sourceLabel: topic,
    tldr: `TL;DR of ${topic}: This section covers the fundamental concepts, key definitions, and practical applications that are essential for understanding ${topic}.`,
    bullets: [
      `Core concepts and foundational principles of ${topic}`,
      `Key terminology and definitions you need to know`,
      `Practical applications and real-world examples`,
      `Common misconceptions and important study tips`,
      `Connection to other related topics and concepts`
    ]
  }));
}

/**
 * Generate interactive flashcards for active recall practice
 */
export async function generateFlashcards(ctx: StudyContext): Promise<Flashcard[]> {
  await sleep(1200);
  
  const topics = pickTopics(ctx);
  const cards: Flashcard[] = [];
  
  topics.forEach((topic, topicIndex) => {
    const questions = [
      {
        q: `What is the main purpose of ${topic}?`,
        a: `${topic} serves as a fundamental concept that helps explain and organize key principles in this subject area.`
      },
      {
        q: `List three key characteristics of ${topic}`,
        a: `1) Primary feature that defines its core function\n2) Secondary attribute that supports its application\n3) Unique property that distinguishes it from similar concepts`
      },
      {
        q: `How does ${topic} relate to other concepts?`,
        a: `${topic} connects to broader themes by providing a foundation for understanding more complex ideas and practical applications.`
      },
      {
        q: `What are common mistakes when studying ${topic}?`,
        a: `Students often confuse ${topic} with similar concepts, forget to consider practical applications, and overlook its connections to other topics.`
      },
      {
        q: `Give a practical example of ${topic}`,
        a: `A real-world application of ${topic} can be seen in everyday situations where its principles help solve problems or explain phenomena.`
      },
      {
        q: `Why is ${topic} important to understand?`,
        a: `Understanding ${topic} is crucial because it forms the basis for more advanced concepts and has practical applications in various contexts.`
      }
    ];
    
    questions.forEach((question, qIndex) => {
      cards.push({
        id: `${topicIndex}-${qIndex}`,
        q: question.q,
        a: question.a,
        sourceLabel: topic,
        known: false
      });
    });
  });
  
  return cards;
}

/**
 * Generate multiple choice quiz questions for assessment
 */
export async function generateQuiz(ctx: StudyContext): Promise<MCQ[]> {
  await sleep(1200);
  
  const topics = pickTopics(ctx);
  const quiz: MCQ[] = [];
  
  topics.forEach((topic, topicIndex) => {
    const questions = [
      {
        question: `Which of the following best describes ${topic}?`,
        options: [
          `A complex system with multiple components`,
          `A fundamental concept with practical applications`,
          `An outdated theory with limited use`,
          `A simple idea with no real-world relevance`
        ],
        correctIndex: 1
      },
      {
        question: `What is the most important aspect of ${topic}?`,
        options: [
          `Its historical development`,
          `Its theoretical framework`,
          `Its practical applications`,
          `Its complexity level`
        ],
        correctIndex: 2
      },
      {
        question: `How should you approach studying ${topic}?`,
        options: [
          `Memorize all details without understanding`,
          `Focus only on definitions`,
          `Connect concepts and practice application`,
          `Skip the difficult parts`
        ],
        correctIndex: 2
      },
      {
        question: `Which statement about ${topic} is most accurate?`,
        options: [
          `It exists in isolation from other concepts`,
          `It only has theoretical value`,
          `It connects to many other important ideas`,
          `It is too complex to understand fully`
        ],
        correctIndex: 2
      },
      {
        question: `The best way to remember ${topic} is to:`,
        options: [
          `Read about it once and move on`,
          `Create connections and practice regularly`,
          `Only focus on memorizing facts`,
          `Avoid reviewing it multiple times`
        ],
        correctIndex: 1
      }
    ];
    
    questions.forEach((q, qIndex) => {
      quiz.push({
        id: `${topic}-${qIndex}`,
        question: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        topic: topic
      });
    });
  });
  
  return quiz;
}