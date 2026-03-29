import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { LinearProgress, Box, Typography } from "@mui/material";

const ProgressBar = () => {
  const { currentIndex, questions } = useSelector(
    (state: RootState) => state.quiz
  );

  if (!questions.length) return null;

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <Box sx={{ width: "100%", p: 2 }}>
      <Typography variant="body2" mb={1}>
        Progress: {currentIndex + 1} / {questions.length}
      </Typography>
      <LinearProgress variant="determinate" value={progress} />
    </Box>
  );
};

export default ProgressBar;