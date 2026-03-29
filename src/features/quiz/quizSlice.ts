import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

interface QuizState {
  questions: Question[];
  currentIndex: number;
  score: number;
  selectedAnswer: string | null;
  showResult: boolean;
}

const initialState: QuizState = {
  questions: [],
  currentIndex: 0,
  score: 0,
  selectedAnswer: null,
  showResult: false,
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    setQuizData: (state, action: PayloadAction<Question[]>) => {
      state.questions = action.payload;
    },

    answerQuestion: (state, action: PayloadAction<string>) => {
      state.selectedAnswer = action.payload;

      const currentQ = state.questions[state.currentIndex];
      if (action.payload === currentQ.correctAnswer) {
        state.score += 1;
      }
    },

    nextQuestion: (state) => {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        state.selectedAnswer = null;
      } else {
        state.showResult = true;
      }
    },

    resetQuiz: (state) => {
      state.currentIndex = 0;
      state.score = 0;
      state.selectedAnswer = null;
      state.showResult = false;
    },
  },
});

export const {
  setQuizData,
  answerQuestion,
  nextQuestion,
  resetQuiz,
} = quizSlice.actions;

export default quizSlice.reducer;