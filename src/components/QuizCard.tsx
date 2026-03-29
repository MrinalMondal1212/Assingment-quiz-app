import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { answerQuestion, nextQuestion } from "../features/quiz/quizSlice";

import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Box,
} from "@mui/material";

const QuizCard = () => {
  const dispatch = useDispatch();
  const { questions, currentIndex, selectedAnswer } = useSelector(
    (state: RootState) => state.quiz
  );

  if (!questions.length) return <h2>Loading...</h2>;

  const currentQ = questions[currentIndex];

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="80vh"
      bgcolor="#f5f7fb"
    >
      <Card
        sx={{
          width: 500,
          p: 3,
          borderRadius: 4,
          boxShadow: 5,
        }}
      >
        <CardContent>
          <Typography variant="subtitle2" color="text.secondary">
            Question {currentIndex + 1} of {questions.length}
          </Typography>

          <Typography variant="h6" mt={2} fontWeight="bold">
            {currentQ.question}
          </Typography>

          <Stack spacing={2} mt={3}>
            {currentQ.options.map((opt) => {
              const isSelected = selectedAnswer === opt;

              return (
                <Button
                  key={opt}
                  variant={isSelected ? "contained" : "outlined"}
                  onClick={() => dispatch(answerQuestion(opt))}
                  sx={{
                    justifyContent: "flex-start",
                    textTransform: "none",
                    borderRadius: 2,
                    px: 2,
                    py: 1.5,
                    fontWeight: 500,
                    transition: "0.3s",
                  }}
                >
                  {opt}
                </Button>
              );
            })}
          </Stack>

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 4, py: 1.5, borderRadius: 2 }}
            onClick={() => dispatch(nextQuestion())}
            disabled={!selectedAnswer}
          >
            Next Question →
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default QuizCard;