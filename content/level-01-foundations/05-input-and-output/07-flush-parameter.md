---
title: "flush Parameter"
type: python-concept
level: 1
topic: 5
tags: [flush-parameter]
---

## 1. What is it?

**`flush` is the parameter of `print()` that forces the output to appear immediately instead of waiting in a buffer.**

```python
print("Please wait...", end="", flush=True)
```

---

## 2. Why does it exist?

For speed, Python (and the operating system) collects output in a small storage area (a buffer) and sends it in batches. Sometimes you want text to appear **now**.

---

## 3. When should I use it?

Use `flush=True` for progress messages without a new line, prompts, live logs, and when output goes to a file or pipe that someone is watching.

---

## 4. How does it work?

### Why it matters

When the output is a terminal, text is usually shown when a new line is printed. With `end=""` there is no new line, so the text may not appear until later.

```python
import time

print("Working", end="", flush=True)
for _ in range(3):
    time.sleep(0.5)
    print(".", end="", flush=True)
print(" done")
```

Without `flush=True` you might see nothing for 1.5 seconds and then everything at once.

### Using stdout directly

```python
import sys

sys.stdout.write("Saving...")
sys.stdout.flush()
```

### Run Python unbuffered

```text
python -u script.py
```

or set the environment variable `PYTHONUNBUFFERED=1`.

### Files

```python
with open("log.txt", "w") as f:
    print("start", file=f, flush=True)
```

Writes the line to the file right away. Closing the file (`with`) also flushes it.

---

## 5. Syntax and rules

```text
print(values, flush=True)
```

---

## 6. Parameters and return values

`flush=True` calls the stream's `flush()` after printing. Default is `False`.

---

## 7. My practical examples

### Example 1: Spinner

```python
import time

for ch in "|/-\\|/-\\":
    print("\r" + ch, end="", flush=True)
    time.sleep(0.1)
print("\rDone!")
```

### Example 2: Live log to file

```python
with open("live.log", "w") as f:
    for i in range(3):
        print("step", i, file=f, flush=True)
```

### Example 3: Prompt before waiting

```python
print("Enter your name: ", end="", flush=True)
name = input()
```

### Example 4: Practice

Write a countdown from 5 that updates on one line using `\r` and `flush=True`.

---

## 8. Common mistakes

### Mistake 1: Using `flush=True` in every print

It slows heavy printing.

### Mistake 2: Expecting instant output with `end=""`

Add `flush=True`.

### Mistake 3: Forgetting that closing a file flushes it

Often no manual flush is needed.

---

## 9. Edge cases

### 1. Interactive terminals are often line-buffered

Output appears at each new line.

### 2. Pipes and files are block-buffered

Output appears in chunks.

### 3. `input()` flushes its prompt automatically

So prompts always appear before waiting.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| print() | The function |
| end Parameter | Often paired with flush |
| sys.stdout.flush() | Manual flush |
| Buffer | Temporary storage |
| python -u | Unbuffered mode |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can show live progress with `flush=True`.
- [ ] I understand buffering.
- [ ] I know `python -u`.
