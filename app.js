const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to AWS DevOps CI/CD Project - Version 2!");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
  });
});

module.exports = app;
