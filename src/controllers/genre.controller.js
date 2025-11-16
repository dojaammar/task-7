const Genre = require('../models/Genre');
exports.createGenre = async (req, res) => {
    try {
        const genre = await Genre.create(req.body);
        res.status(201).json({ success: true, data: genre });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

exports.getGenres = async (req, res) => {
    try {
        const genres = await Genre.find();
        res.status(200).json({ success: true, data: genres });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getGenre = async (req, res) => {
    try {
        const genre = await Genre.findById(req.params.id);
        if (!genre) return res.status(404).json({ success: false, message: "Genre not found" });
        res.status(200).json({ success: true, data: genre });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};


exports.updateGenre = async (req, res) => {
    try {
        const genre = await Genre.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!genre) return res.status(404).json({ success: false, message: "Genre not found" });
        res.status(200).json({ success: true, data: genre });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

exports.deleteGenre = async (req, res) => {
    try {
        const genre = await Genre.findByIdAndDelete(req.params.id);
        if (!genre) return res.status(404).json({ success: false, message: "Genre not found" });
        res.status(200).json({ success: true, message: "Genre deleted" });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
