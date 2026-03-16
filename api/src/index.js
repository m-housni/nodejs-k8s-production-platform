
const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.json({status:"ok", service:"node-api"});
});

app.get("/health", (req,res)=>{
  res.send("healthy");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log("API running on port", port);
});
