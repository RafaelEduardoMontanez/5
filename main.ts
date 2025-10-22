let distancia3 = 0
let distancia2 = 0
let distancia1 = 0
basic.showIcon(IconNames.Heart)
basic.forever(function () {
    // Sensor 1 (frontal)
    distancia1 = sonar.ping(
    DigitalPin.P1,
    DigitalPin.P2,
    PingUnit.Centimeters
    )
    // Sensor 2 (izquierdo)
    distancia2 = sonar.ping(
    DigitalPin.P13,
    DigitalPin.P14,
    PingUnit.Centimeters
    )
    // Sensor 3 (derecho)
    distancia3 = sonar.ping(
    DigitalPin.P15,
    DigitalPin.P16,
    PingUnit.Centimeters
    )
    // Si detecta algo cerca
    if (distancia1 < 40 && distancia1 > 0) {
        music.playTone(262, music.beat(BeatFraction.Quarter))
        basic.showArrow(ArrowNames.North)
        pins.digitalWritePin(DigitalPin.P0, 1)
    } else if (distancia2 < 40 && distancia2 > 0) {
        music.playTone(330, music.beat(BeatFraction.Quarter))
        basic.showArrow(ArrowNames.West)
        pins.digitalWritePin(DigitalPin.P0, 1)
    } else if (distancia3 < 40 && distancia3 > 0) {
        music.playTone(392, music.beat(BeatFraction.Quarter))
        basic.showArrow(ArrowNames.East)
        pins.digitalWritePin(DigitalPin.P0, 1)
    } else {
        basic.clearScreen()
        pins.digitalWritePin(DigitalPin.P0, 0)
    }
    basic.pause(200)
})
