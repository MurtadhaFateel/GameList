const Game = require('../models/game')

const index = async (req, res) => {
    const foundGames = await Game.find()
    console.log(foundGames)
    res.render('games/index.ejs', { games: foundGames })
}

const showNewForm = (req, res) => {
    res.render('games/new.ejs')
}

const create = async (req, res) => {
    const createdGame = await Game.create(req.body)
    res.redirect('/games')
}

const show = async (req, res) => {
    const foundGame = await Game.findById(req.params.gameId).populate('owner', 'username')
    console.log(foundGame)
    if(!foundGame) {
        return res.render('error.ejs', {message: 'Game not found'})
    }

    let userHasWishlisted = false

    if(req.session.user) {
        userHasWishlisted = foundGame.wishlistedByUser.includes(req.session.user._id)
    }

    res.render('games/show.ejs', {
        game: foundGame,
        userHasWishlisted: userHasWishlisted,
    })
}

module.exports = {
    index,
    showNewForm,
    create, 
    show,

}