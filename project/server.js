const express = require("express");
const app = express();
const PORT = 3003;
app.use(express.static('public'));

app.get("/", (req, res) => {
  console.log(__dirname);
  res.sendFile(__dirname + `/view/index.html`);
});

app.get("/about", (req, res) => {
  res.sendFile(__dirname + `/view/about.html`)
});

app.get("/test", (req, res) => {
  res.send("Success!");
});

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
