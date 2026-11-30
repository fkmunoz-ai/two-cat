scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile1`, function (sprite, location) {
    game.gameOver(true)
    game.setGameOverEffect(true, effects.confetti)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    game.gameOver(false)
    game.setGameOverEffect(false, effects.melt)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (pusing.vy == 0) {
        pusing.vy = -150
    }
})
let pusing: Sprite = null
scene.setBackgroundColor(9)
pusing = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . 3 5 . . . 
    . . . . . . . . . . . 3 3 3 . . 
    3 3 3 . . . . . . . . 3 . . . . 
    . . . 3 3 3 . . 3 3 3 3 . . . . 
    . . 3 3 . 3 3 3 3 . . 3 3 . . . 
    . 3 . . . . . . . . . . . 3 . . 
    3 . . . . . . . . . . . . . 3 . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
controller.moveSprite(pusing)
tiles.setCurrentTilemap(tilemap`level2`)
pusing.ay = 350
scene.cameraFollowSprite(pusing)
