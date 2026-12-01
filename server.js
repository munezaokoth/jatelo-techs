const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve everything in /public as static assets
app.use(express.static(path.join(__dirname, "public"), {
  extensions: ["html"],
  maxAge: "1d",
}));

// Fallback: any unmatched route serves index.html (fine for a single-page site)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Jatelo portfolio site running on port ${PORT}`);
});
