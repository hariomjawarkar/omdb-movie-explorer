const express = require("express");
const router = express.Router();
const axios = require("axios");

// SEARCH with pagination
router.get("/search", async (req, res) => {
    const { title, page = 1 } = req.query;

    if (!title) return res.json({ Response: "False", Error: "No title provided" });

    try {
        const response = await axios.get(
            `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${title}&page=${page}`
        );
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

// GET MOVIE DETAILS
router.get("/movie/:id", async (req, res) => {
    try {
        const response = await axios.get(
            `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${req.params.id}&plot=full`
        );
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;
