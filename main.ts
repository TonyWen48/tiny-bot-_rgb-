//  Tiny:bit RGB LED 智慧交通號誌
//  教學設計：溫鵬興
//  A鍵：尖峰模式
//  B鍵：離峰模式
let peak = true
let start_time = input.runningTime()
let last_state = -1
//  大星星
let big_star = images.createImage(`
    # . # . #
    . # # # .
    # # # # #
    . # # # .
    # . # . #
`)
//  小星星
let small_star = images.createImage(`
    . . . . .
    . . # . .
    . # # # .
    . . # . .
    . . . . .
`)
//  A鍵：切換尖峰模式
input.onButtonPressed(Button.A, function on_button_pressed_a() {
    
    peak = true
    start_time = input.runningTime()
    last_state = -1
})
//  B鍵：切換離峰模式
input.onButtonPressed(Button.B, function on_button_pressed_b() {
    
    peak = false
    start_time = input.runningTime()
    last_state = -1
})
//  RGB LED 顏色控制
function set_rgb(r: number, g: number, b: number) {
    Tinybit.RGB_Car_Big2(r, g, b)
}

//  主程式
basic.forever(function on_forever() {
    let t: number;
    let state: number;
    
    let elapsed = input.runningTime() - start_time
    if (peak) {
        t = elapsed % 20000
        if (t < 5000) {
            state = 0
        } else if (t < 8000) {
            state = 1 + Math.idiv(t - 5000, 500) % 2
        } else if (t < 10000) {
            state = 3
        } else if (t < 15000) {
            state = 4
        } else {
            state = 5 + Math.idiv(t - 15000, 1000)
        }
        
        if (state != last_state) {
            last_state = state
            basic.clearScreen()
            if (state == 0 || state == 2) {
                set_rgb(0, 255, 0)
            } else if (state == 1) {
                set_rgb(0, 0, 0)
            } else if (state == 3) {
                set_rgb(255, 255, 0)
            } else if (state == 4) {
                set_rgb(255, 0, 0)
            } else {
                set_rgb(255, 0, 0)
                basic.showNumber(10 - state)
            }
            
        }
        
    } else {
        //  離峰模式：每0.5秒切換
        state = 20 + Math.idiv(elapsed, 500) % 2
        if (state != last_state) {
            last_state = state
            if (state == 20) {
                set_rgb(255, 255, 0)
                big_star.showImage(0)
            } else {
                set_rgb(0, 0, 0)
                small_star.showImage(0)
            }
            
        }
        
    }
    
    basic.pause(20)
})
