const Game = require('../models/game')

const index = async (req, res) => {
    const foundGames = await Game.find()
    res.render('games/index.ejs', { Games: foundGames })
}

const showNewForm = (req, res) => {
    res.render('games/new.ejs')
}

const create = async (req, res) => {
    const createdGame = await Game.create(req.body)
    res.redirect('/games')
}

const show = async (req, res) => {

}

module.exports = {
    index,
    showNewForm,
    create, 
    show,

}