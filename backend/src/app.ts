
import express from "express";
import cors from "cors";
import caseRoutes from "./routes/caseRoutes";
import reviewRoutes from "./routes/reviewRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    status: "OK",
    message: "Onboarding Reviewer API is running"
  });
});

app.use("/api/cases", caseRoutes);
app.use("/api/reviews", reviewRoutes);

export default app;
