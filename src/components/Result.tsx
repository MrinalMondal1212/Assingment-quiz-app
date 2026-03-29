import { useDispatch, useSelector } from "react-redux";
import { resetQuiz } from "../features/quiz/quizSlice";
import type { RootState } from "../store/store";

import { Card, CardContent, Typography, Button, Box } from "@mui/material";

const Result = () => {
  const dispatch = useDispatch();
  const { score, questions } = useSelector((state: RootState) => state.quiz);

  const percentage = (score / questions.length) * 100;

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="80vh"
      bgcolor="#f5f7fb"
    >
      <Card sx={{ width: 400, p: 3, borderRadius: 4, boxShadow: 5 }}>
        <CardContent sx={{ textAlign: "center" }}>
          <Typography variant="h5" fontWeight="bold">
            🎉 Quiz Completed!
          </Typography>

          <Typography variant="h6" mt={2}>
            Score: {score} / {questions.length}
          </Typography>

          <Typography variant="body1" mt={1}>
            {percentage >= 70 ? "Great job! 🚀" : "Keep practicing 💪"}
          </Typography>

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 4, py: 1.5, borderRadius: 2 }}
            onClick={() => dispatch(resetQuiz())}
          >
            Restart Quiz
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Result;