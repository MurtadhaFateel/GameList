const mongoose = require('mongoose')

//COMMENTS SCHEMA
const commentsSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true,
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    }, 
}, { timestamps: true })

const gameSchema = new mongoose.Schema({
    title : {
        type: String,
        required: true,
    },
    year : {
        type: Number,
        required: true,
    },
    rating : {
        type: Number,
        required: true,
    }, 
    image : {
        type: String,
        default: 'images/games-placeholder.jpg',
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    wishlistedByUser: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
    comments: [commentsSchema],
}, {timestamps: true})

const Game = mongoose.model('Game', gameSchema)

module.exports = Game