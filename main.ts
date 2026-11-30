namespace SpriteKind {
    export const fren = SpriteKind.create()
    export const coin = SpriteKind.create()
    export const MiniMenu = SpriteKind.create()
    export const Checkpoint = SpriteKind.create()
    export const _SWORD = SpriteKind.create()
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Checkpoint, function (sprite, otherSprite) {
    if (controller.right.isPressed()) {
        animation.runImageAnimation(
        Totem,
        assets.animation`TotemCheck`,
        130,
        true
        )
        Checkpoint = 1
    }
})
function MainMenu () {
    Zaarh_or_Nemesis = sprites.create(assets.image`FakeMenuCharacter`, SpriteKind.Player)
    tiles.setCurrentTilemap(tilemap`Menu fake map`)
    scene.setBackgroundImage(assets.image`Menu background image`)
    story.startCutscene(function () {
        story.showPlayerChoices("Load Game", "New Game", "Credits")
        if (story.checkLastAnswer("New Game")) {
            blockSettings.clear()
            story.printText("PICK YOUR CHARACTER:", 80, 40, 4, 13, story.TextSpeed.VeryFast)
            story.showPlayerChoices("Nemesis", "Zaarh")
            if (story.checkLastAnswer("Nemesis")) {
                story.cancelCurrentCutscene()
                Zaarh_or_Nemesis = sprites.create(assets.image`Nemesis`, SpriteKind.Player)
                Zaarh_or_Nemesis.ay = 300
                scene.cameraFollowSprite(Zaarh_or_Nemesis)
                controller.moveSprite(Zaarh_or_Nemesis, 100, 0)
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`NemesisRight`,
                130,
                characterAnimations.rule(Predicate.FacingRight, Predicate.NotMoving)
                )
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`NemesisRunRight`,
                130,
                characterAnimations.rule(Predicate.MovingRight)
                )
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`NemesisLeft`,
                130,
                characterAnimations.rule(Predicate.FacingLeft, Predicate.NotMoving)
                )
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`NemesisRunLeft`,
                130,
                characterAnimations.rule(Predicate.MovingLeft)
                )
                Current_level = 1
                blockSettings.writeNumber("currentlevel", 1)
                blockSettings.writeNumber("nemesis=character", 1)
                blockSettings.writeNumber("zaarh=character", 0)
                Start_level()
            } else if (story.checkLastAnswer("Zaarh")) {
                story.cancelCurrentCutscene()
                Zaarh_or_Nemesis = sprites.create(assets.image`Zaarh`, SpriteKind.Player)
                Zaarh_or_Nemesis.ay = 300
                scene.cameraFollowSprite(Zaarh_or_Nemesis)
                controller.moveSprite(Zaarh_or_Nemesis, 100, 0)
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`ZaarhRight`,
                130,
                characterAnimations.rule(Predicate.FacingRight, Predicate.NotMoving)
                )
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`ZaarhRunRight`,
                130,
                characterAnimations.rule(Predicate.MovingRight)
                )
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`ZaarhLeft`,
                130,
                characterAnimations.rule(Predicate.FacingLeft, Predicate.NotMoving)
                )
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`ZaarhRunLeft`,
                130,
                characterAnimations.rule(Predicate.MovingLeft)
                )
                Current_level = 1
                blockSettings.writeNumber("currentlevel", 1)
                blockSettings.writeNumber("zaarh=character", 1)
                blockSettings.writeNumber("nemesis=character", 0)
                Start_level()
            }
        }
        if (story.checkLastAnswer("Load Game") && blockSettings.exists("currentlevel")) {
            Current_level = blockSettings.readNumber("currentlevel")
            if (blockSettings.readNumber("zaarh=character") == 1) {
                Zaarh_or_Nemesis = sprites.create(assets.image`Zaarh`, SpriteKind.Player)
                characterAnimations.setController(Zaarh_or_Nemesis, true)
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`ZaarhRight`,
                130,
                characterAnimations.rule(Predicate.FacingRight, Predicate.NotMoving)
                )
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`ZaarhRunRight`,
                130,
                characterAnimations.rule(Predicate.MovingRight)
                )
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`ZaarhLeft`,
                130,
                characterAnimations.rule(Predicate.FacingLeft, Predicate.NotMoving)
                )
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`ZaarhRunLeft`,
                130,
                characterAnimations.rule(Predicate.MovingLeft)
                )
                story.cancelCurrentCutscene()
            } else if (blockSettings.readNumber("nemesis=character") == 1) {
                Zaarh_or_Nemesis = sprites.create(assets.image`Nemesis`, SpriteKind.Player)
                characterAnimations.setController(Zaarh_or_Nemesis, true)
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`NemesisRight`,
                130,
                characterAnimations.rule(Predicate.FacingRight, Predicate.NotMoving)
                )
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`NemesisRunRight`,
                130,
                characterAnimations.rule(Predicate.MovingRight)
                )
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`NemesisLeft`,
                130,
                characterAnimations.rule(Predicate.FacingLeft, Predicate.NotMoving)
                )
                characterAnimations.loopFrames(
                Zaarh_or_Nemesis,
                assets.animation`NemesisRunLeft`,
                130,
                characterAnimations.rule(Predicate.MovingLeft)
                )
                story.cancelCurrentCutscene()
            }
            Zaarh_or_Nemesis.ay = 300
            scene.cameraFollowSprite(Zaarh_or_Nemesis)
            controller.moveSprite(Zaarh_or_Nemesis, 100, 0)
            Start_level()
        }
    })
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Zaarh_or_Nemesis.vy == 0) {
        Zaarh_or_Nemesis.vy = -110
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.coin, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.changeScoreBy(1)
})
controller.combos.attachCombo(" a + b", function () {
    B_press_rotate += 1
    if (B_press_rotate == 1) {
        inventory = sprites.create(assets.image`sword idcond`, SpriteKind._SWORD)
        inventory.setStayInScreen(true)
        inventory.setPosition(0, 0)
    }
})
function Start_level () {
    if (Current_level == 1) {
        tiles.setCurrentTilemap(tilemap`Level1`)
        scene.setBackgroundImage(assets.image`BackgroundSunset`)
    } else if (Current_level == 2) {
    	
    } else if (Current_level == 3) {
    	
    } else if (Current_level == 4) {
    	
    } else if (Current_level == 5) {
    	
    } else if (Current_level == 6) {
    	
    }
    for (let value of tiles.getTilesByType(assets.tile`PlayerSpawn`)) {
        tiles.placeOnTile(Zaarh_or_Nemesis, value)
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`CoinSpawn`)) {
        Coin = sprites.create(assets.image`Coin`, SpriteKind.coin)
        tiles.placeOnTile(Coin, value)
        animation.runImageAnimation(
        Coin,
        assets.animation`CoinRoll`,
        130,
        true
        )
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
    for (let value of tiles.getTilesByType(assets.tile`CheckPointSpawner`)) {
        Totem = sprites.create(assets.image`TotemChkpt`, SpriteKind.Checkpoint)
        tiles.placeOnTile(Totem, value)
        animation.runImageAnimation(
        Totem,
        assets.animation`TotemUnchecked`,
        130,
        true
        )
        tiles.setTileAt(value, assets.tile`transparency16`)
    }
}
let Coin: Sprite = null
let inventory: Sprite = null
let Current_level = 0
let Zaarh_or_Nemesis: Sprite = null
let Checkpoint = 0
let Totem: Sprite = null
let B_press_rotate = 0
MainMenu()
B_press_rotate = 0
