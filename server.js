// server.js
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public")); // phục vụ file tĩnh từ thư mục public

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
