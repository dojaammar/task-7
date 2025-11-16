const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Movie title is required']
    },
    director: {
        type: String,
        required: [true, 'Director is required']
    },
    genre: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Genre',
        required: true
    },
    releaseYear: {
        type: Number,
        min: 1880,
        max: new Date().getFullYear()
    },
    rating: {
        type: Number,
        min: 0,
        max: 10
    },
    duration: {
        type: Number
    },
    description: {
        type: String
    },
    price: {
        type: Number,
        required: [true, 'Movie price is required']
    },
    inStock: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Movie', MovieSchema);
