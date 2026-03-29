import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setQuizData } from "../features/quiz/quizSlice";
import { quizData } from "../features/quiz/quizData";
import type { RootState } from "../store/store";

import QuizCard from "../components/QuizCard";
import Result from "../components/Result";
import ProgressBar from "../components/ProgressBar";

const QuizPage = () => {
  const dispatch = useDispatch();
  const { showResult } = useSelector((state: RootState) => state.quiz);

useEffect(() => {
  dispatch(setQuizData(quizData));
}, [dispatch]);

  return (
    <>
      <ProgressBar />
      {showResult ? <Result /> : <QuizCard />}
    </>
  );
};

export default QuizPage;