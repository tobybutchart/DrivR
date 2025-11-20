let gap = 4
let space = 0
let spaces = gap
let ticks = 0
let car: game.LedSprite = null
let obstacles: game.LedSprite[] = []
let level = 0
let timer = 1000
let notes = [110, 220, 440, 880, 1760, 3520]
let carNote = notes[3]
let carsNote = notes[4]
let badCtrlNote = notes[1]

function glissDown() {
    const duration = music.beat(BeatFraction.Eighth)
    let timePlayed = 0
    for (let repeat = 0; repeat < 3; repeat++) {
        for (let freq = 3; freq >= 0; freq--) {
            timePlayed += duration
            music.playTone(notes[freq], duration)
        }
    } 
    return timePlayed
}

function glissUp() {
    const duration = music.beat(BeatFraction.Sixteenth)
    let timePlayed = 0
    for (let repeat = 0; repeat < 3; repeat++) {
        for (let freq = 0; freq < 6; freq++) {
            timePlayed += duration
            music.playTone(notes[freq], duration)
        }
    }
    return timePlayed
}

function checkCollision() {
    for (let obstacle of obstacles) {
        if (obstacle.get(LedSpriteProperty.Y) == car.get(LedSpriteProperty.Y) && obstacle.get(LedSpriteProperty.X) == car.get(LedSpriteProperty.X)) {
            glissDown()
            game.setScore(ticks)
            game.gameOver()
        }
    }
}

function startMessage() {
    const interval = 180
    let duration = music.beat(BeatFraction.Quarter)
    music.playTone(notes[0], duration)
    basic.showString("3", interval)
    music.playTone(notes[1], duration)
    basic.showString("2", interval)
    music.playTone(notes[2], duration)
    basic.showString("1", interval)
    music.playTone(notes[3], duration * 4)
    basic.pause(500)
}

function init() {
    car = game.createSprite(2, 4)
    car.set(LedSpriteProperty.Blink, 300)
}

function moveCars() {
    while (obstacles.length > 0 && obstacles[0].get(LedSpriteProperty.Y) == 4) {
        obstacles.removeAt(0).delete()
    }

    for (let obstacle of obstacles) {
        obstacle.change(LedSpriteProperty.Y, 1)
    }

    if (spaces >= gap) {
        space = randint(0, 4)
        for (let i = 0; i <= 4; i++) {
            if (i != space) {
                obstacles.push(game.createSprite(i, 0))
            }
        }
        spaces = 0
    } else {
        spaces++
    }

    music.playTone(carsNote, music.beat(BeatFraction.Sixteenth))
}

function checkLevelUp() {
    ticks++
    let offset = 0
    if (ticks % 10 == 0) {
        if (ticks % 20 == 0 && gap > 2) {
            gap--
        }
        level += 100
        offset = glissUp()
    }
    basic.pause((timer - level) - offset)
}

function moveCar(moveLeft: boolean) {
    if (car != null) {
        let move = moveLeft ? -1 : 1;
        let x = car.get(LedSpriteProperty.X)
        if ((moveLeft && x <= 0) || (!moveLeft && x >= 4)) {
            music.playTone(badCtrlNote, music.beat(BeatFraction.Sixteenth))
            console.log(moveLeft)
            console.log(move)
            console.log(x)
        } else {
            music.playTone(carNote, music.beat(BeatFraction.Sixteenth))
            car.change(LedSpriteProperty.X, move)
            checkCollision()
        }
        
    }
}

input.onButtonPressed(Button.A, function () {
    moveCar(true)
})

input.onButtonPressed(Button.B, function () {
    moveCar(false)
})

startMessage()
init()

basic.forever(function () {
    moveCars()
    checkCollision()
    checkLevelUp()
})