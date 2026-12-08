---
title: "Infinite Loops"
type: python-concept
level: 2
topic: 7
tags: [infinite-loops]
---

## 1. What is it?

**An infinite loop is a loop that never stops on its own.**

```python
while True:
    print("running...")
```

It prints forever until you stop the program (press `Ctrl + C`).

---

## 2. Why does it exist?

Some programs are meant to run forever: servers, games, menus, background workers. Others get stuck by mistake.

---

## 3. When should I use it?

Use `while True` with a `break` for menus and retry loops. Treat an unplanned infinite loop as a bug.

---

## 4. How does it work?

### Intentional

```python
while True:
    command = input("> ")
    if command == "quit":
        break
    print("You typed", command)
```

### Accidental

```python
n = 5
while n > 0:
    print(n)
    # forgot n -= 1
```

### Ways to stop

- Make the condition become false.
- Use `break` or `return`.
- Raise an exception.
- Press `Ctrl + C` (`KeyboardInterrupt`) in the terminal.

### Safety limit

```python
tries = 0
while True:
    tries += 1
    if tries > 1000:
        break
```

### Sleep in long-running loops

```python
import time

while True:
    do_work()
    time.sleep(1)       # avoid using 100% CPU
```

---

## 5. Syntax and rules

```text
while True:
    ...
    if stop_condition:
        break
```

`for x in itertools.count():` is another infinite loop.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Guess game

```python
secret = 7
while True:
    guess = int(input("Guess: "))
    if guess == secret:
        print("Correct!")
        break
```

### Example 2: Cycle

```python
from itertools import cycle

colors = cycle(["red", "green"])
for _ in range(5):
    print(next(colors))
```

### Example 3: Handle Ctrl+C

```python
try:
    while True:
        pass
except KeyboardInterrupt:
    print("Stopped")
```

### Example 4: Practice

Write a menu that repeats until the user chooses "Exit".

---

## 8. Common mistakes

### Mistake 1: Forgetting to update the loop condition

Infinite loop.

### Mistake 2: No `break` in `while True`

Never ends.

### Mistake 3: Busy loops

Use `sleep` to avoid burning CPU.

---

## 9. Edge cases

### 1. `Ctrl + C` raises `KeyboardInterrupt`.

### 2. Infinite loops with `yield`

Generators can be infinite safely.

### 3. Loops waiting for I/O

Prefer proper waiting tools.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| while Loop | Main loop type |
| break | Exit |
| itertools.count / cycle | Infinite iterators |
| KeyboardInterrupt | Stopping a program |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write safe infinite loops with `break`.
- [ ] I can spot accidental ones.
