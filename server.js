import express from "express";
import moodsRouter from "./routes/moods.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API server is running. Try /api/moods");
});

app.use("/api/moods", moodsRouter);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});