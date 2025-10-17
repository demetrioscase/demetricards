import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("AWS server is online");
});

app.get("/ping", (req, res) => {
  console.log("Ping received from local machine!");
  res.json({ message: "Pong from AWS" });
});

app.listen(80, () => console.log("AWS app listening on port 80"));
