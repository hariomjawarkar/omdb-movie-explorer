require("dotenv").config();
const express = require("express");
const cors = require("cors");
const movies = require("./routes/movies");

const app = express();
app.use(cors());

// All ROUTES go under /api
app.use("/api", movies);

app.get("/", (req, res) => {
    res.send("OMDB API Backend Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
