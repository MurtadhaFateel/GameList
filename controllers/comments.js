const Game = require('../models/game')

const create = async (req, res) => {
    const foundGame = await Game.findById(req.params.gameId)
    
    if(!foundGame) {
        return res.render('error.ejs', { message: 'Game not found.' })
    }

    req.body.author = req.session.user._id

    foundGame.comments.push(req.body)
    await foundGame.save()

    res.redirect(`/games/${req.params.gameId}`)
}

module.exports = {
    create,
}