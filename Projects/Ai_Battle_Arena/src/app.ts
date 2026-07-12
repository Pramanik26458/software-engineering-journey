import express from "express";

const app = express();
app.get("/health", (req, res) => {
  res
    .status(200)
    .json({
      status: "success",
      message: "Welcome to the AI Battle Arena API!",
    });
});
export default app;
