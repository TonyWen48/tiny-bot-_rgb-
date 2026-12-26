
# Tiny:bit RGB LED 智慧交通號誌
# 教學設計：溫鵬興
# A鍵：尖峰模式
# B鍵：離峰模式

peak = True
start_time = input.running_time()
last_state = -1

# 大星星
big_star = images.create_image("""
    # . # . #
    . # # # .
    # # # # #
    . # # # .
    # . # . #
""")

# 小星星
small_star = images.create_image("""
    . . . . .
    . . # . .
    . # # # .
    . . # . .
    . . . . .
""")

# A鍵：切換尖峰模式
def on_button_pressed_a():
    global peak, start_time, last_state
    peak = True
    start_time = input.running_time()
    last_state = -1

input.on_button_pressed(Button.A, on_button_pressed_a)

# B鍵：切換離峰模式
def on_button_pressed_b():
    global peak, start_time, last_state
    peak = False
    start_time = input.running_time()
    last_state = -1

input.on_button_pressed(Button.B, on_button_pressed_b)

# RGB LED 顏色控制
def set_rgb(r, g, b):
    Tinybit.RGB_Car_Big2(r, g, b)

# 主程式
def on_forever():
    global last_state

    elapsed = input.running_time() - start_time

    if peak:
        t = elapsed % 20000

        if t < 5000:
            state = 0
        elif t < 8000:
            state = 1 + Math.idiv(t - 5000, 500) % 2
        elif t < 10000:
            state = 3
        elif t < 15000:
            state = 4
        else:
            state = 5 + Math.idiv(t - 15000, 1000)

        if state != last_state:
            last_state = state
            basic.clear_screen()

            if state == 0 or state == 2:
                set_rgb(0, 255, 0)

            elif state == 1:
                set_rgb(0, 0, 0)

            elif state == 3:
                set_rgb(255, 255, 0)

            elif state == 4:
                set_rgb(255, 0, 0)

            else:
                set_rgb(255, 0, 0)
                basic.show_number(10 - state)

    else:
        # 離峰模式：每0.5秒切換
        state = 20 + Math.idiv(elapsed, 500) % 2

        if state != last_state:
            last_state = state

            if state == 20:
                set_rgb(255, 255, 0)
                big_star.show_image(0)
            else:
                set_rgb(0, 0, 0)
                small_star.show_image(0)

    basic.pause(20)

basic.forever(on_forever)
