import express from "express";
import cors from "cors";

const PORT = 4000;

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174","http://localhost:3000"],
    credentials: true,
  }),
);
app.use(express.json());

app.get("/api/message", (req, res) => {
  res.json({
    message: "Hello From Double H Arena",
  });
});

app.listen(PORT, () => {
  console.log(`server is running at PORT: http://localhost:${PORT}`);
});
