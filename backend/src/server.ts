import "dotenv/config";
import app from "./app.js";
import "./database/seed.js";

const PORT = Number(process.env.PORT) || 5001;

app.listen(PORT, () => {
  console.log(`Onboarding Reviewer API running on http://localhost:${PORT}`);
});