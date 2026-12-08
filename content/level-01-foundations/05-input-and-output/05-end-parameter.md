---
title: "end Parameter"
type: python-concept
level: 1
topic: 5
tags: [end-parameter]
---

## 1. What is it?

**`end` is the parameter of `print()` that sets the text printed after the last value. The default is a new line (`\n`).**

```python
print("Hello", end=" ")
print("World")
```

Output:

```text
Hello World
```

---

## 2. Why does it exist?

Sometimes you want several prints to appear on the same line, or want a different ending such as a comma or a tab.

---

## 3. When should I use it?

Use `end` for progress indicators, building lines in loops, tables, and animations.

---

## 4. How does it work?

### Examples

```python
for i in range(1, 6):
    print(i, end=" ")
print()                       # finish the line
```

Output:

```text
1 2 3 4 5 
```

### Other endings

```python
print("Loading", end="...")
print("done")                 # Loading...done

print("A", end="")            # no ending
print("B")                    # AB

print("one", end="\n\n")     # extra blank line
```

### Progress update on the same line

```python
import time

for pct in range(0, 101, 25):
    print(f"\rProgress: {pct}%", end="", flush=True)
    time.sleep(0.3)
print()
```

`\r` moves the cursor back to the start of the line.

### Combine with `sep`

```python
print(1, 2, 3, sep=", ", end="!\n")      # 1, 2, 3!
```

---

## 5. Syntax and rules

```text
print(values, end="text")
```

---

## 6. Parameters and return values

| Value | Effect |
|---|---|
| `"\n"` | Default new line |
| `""` | Stay on the same line |
| `" "` | Space, then next print continues |

---

## 7. My practical examples

### Example 1: Row of stars

```python
for _ in range(5):
    print("*", end="")
print()
```

Output:

```text
*****
```

### Example 2: Triangle

```python
for i in range(1, 5):
    for _ in range(i):
        print("*", end=" ")
    print()
```

### Example 3: Countdown on one line

```python
for n in range(3, 0, -1):
    print(n, end=" ")
print("Go!")
```

### Example 4: Practice

Print a multiplication table where each row is on one line.

---

## 8. Common mistakes

### Mistake 1: Forgetting the final `print()`

The next output continues on the same line.

### Mistake 2: Not flushing

Output may not appear immediately; add `flush=True`.

### Mistake 3: Using `end="\n"` in every print

It is already the default.

---

## 9. Edge cases

### 1. Buffered output

Terminals may wait for a new line to show text.

### 2. Windows vs Unix new lines

Python handles them for you in text mode.

### 3. `end=None` gives the default

A new line.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| print() | The function |
| sep Parameter | Between values |
| flush Parameter | Force output now |
| Escape Sequences | `\n`, `\r`, `\t` |
| Loops | Often combined with `end` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can print on one line in loops.
- [ ] I can combine `sep` and `end`.
- [ ] I can update a line with `\r`.
