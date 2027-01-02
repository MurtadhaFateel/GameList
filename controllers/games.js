const Game = require('../models/game')

//INDEX
const index = async (req, res) => {
    const foundGames = await Game.find()
    //LOG
    console.log(foundGames)

    res.render('games/index.ejs', { games: foundGames })
}

//SHOW NEW FORM
const showNewForm = (req, res) => {
    res.render('games/new.ejs')
}

//CREATE
const create = async (req, res) => {
    if(req.body.image === '') {
        delete req.body.image
    }

    req.body.owner = req.session.user._id
    //LOG
    console.log(req.body)

    //Create game with selected fields
    const createdGame = await Game.create({
        title: req.body.title,
        year: req.body.year,
        rating: req.body.rating,
        image: req.body.image,
        owner: req.session.user._id,
    })
    //LOG
    console.log(createdGame)

    res.redirect('/games')
}

//SHOW 
const show = async (req, res) => {
    const foundGame = await Game.findById(req.params.gameId).populate('owner', 'username').populate('comments.author', 'username')
    //LOG
    console.log(foundGame)
    if(!foundGame) {
        return res.render('error.ejs', { message: 'Game not found' })
    }

    let userHasWishlisted = false

    if(req.session.user) {
        userHasWishlisted = foundGame.wishlistedByUser.includes(req.session.user._id)
    }

    //LOG
    console.log(foundGame)

    res.render('games/show.ejs', {
        game: foundGame,
        userHasWishlisted: userHasWishlisted,
    })
}

//EDIT
const edit = async (req, res) => {
    const foundGame = await Game.findById(req.params.gameId)
    
    if(!foundGame.owner.equals(req.session.user._id)) {
        return res.render('error.ejs', { message: 'Only the owner can do this' })
    }

    res.render('games/edit.ejs', {game: foundGame})
}

//UPDATE
const update = async (req, res) => {
    const foundGame = await Game.findById(req.params.gameId)
    
    if(!foundGame.owner.equals(req.session.user._id)) {
        return res.render('error.ejs', { message: 'Only the owner can do this' })
    }
    
    //Update game details only 
    const updatedGame = await Game.findByIdAndUpdate(req.params.gameId, {
        title: req.body.title,
        year: req.body.year,
        rating: req.body.rating,
        image: req.body.image,

    }, { runValidators: true })
    //LOG
    console.log(updatedGame)

    res.redirect(`/games/${req.params.gameId}`)
}

//DELETE
const deleteGame = async (req, res) => {
    const foundGame = await Game.findById(req.params.gameId)
    
    if(!foundGame.owner.equals(req.session.user._id)) {
        return res.render('error.ejs', { message: 'Only the owner can do this' })
    }

    await Game.findByIdAndDelete(req.params.gameId)
    res.redirect('/games')
}

//WISHLIST
const wishlist = async (req, res) => {
    const foundGame = await Game.findById(req.params.gameId)
    
    if(!foundGame) {
        return res.render('error.ejs', { message: 'Game not found' })
    }

    //Add to wishetlist based on user
    foundGame.wishlistedByUser.addToSet(req.session.user._id)
    await foundGame.save()

    res.redirect(`/games/${req.params.gameId}`)
}

//UNWISHLIST
const unwishlist = async (req, res) => {
    const foundGame = await Game.findById(req.params.gameId)
    if(!foundGame) {
        return res.render('error.ejs', { message: 'Game not found' })
    }

    //Remove from wishlist based on user
    foundGame.wishlistedByUser.pull(req.session.user._id)
    await foundGame.save()

    res.redirect(`/games/${req.params.gameId}`)
}

module.exports = {
    index,
    showNewForm,
    create, 
    show,
    edit,
    update,
    deleteGame,
    wishlist,
    unwishlist,
}