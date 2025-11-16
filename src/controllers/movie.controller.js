const Movie = require('../models/Movie');
exports.createMovie = async (req, res) => {
    try {
        const movie = await Movie.create(req.body);
        res.status(201).json({ success: true, data: movie });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
exports.getMovies = async (req, res) => {
    try {
        const movies = await Movie.find().populate('genre');
        res.status(200).json({ success: true, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getMovie = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id).populate('genre');
        if (!movie) return res.status(404).json({ success: false, message: "Movie not found" });
        res.status(200).json({ success: true, data: movie });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
exports.updateMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!movie) return res.status(404).json({ success: false, message: "Movie not found" });
        res.status(200).json({ success: true, data: movie });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

exports.deleteMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);
        if (!movie) return res.status(404).json({ success: false, message: "Movie not found" });
        res.status(200).json({ success: true, message: "Movie deleted" });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
