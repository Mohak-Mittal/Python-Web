---
title: "print()"
type: python-function
level: 1
topic: 5
tags: [print]
---

## 1. What is it?

**`print()` is the built-in function that shows output on the screen.**

```python
print("Hello, World!")
print(10 + 5)
print("Name:", "Asha", "Age:", 20)
```

Output:

```text
Hello, World!
15
Name: Asha Age: 20
```

---

## 2. Why does it exist?

Programs need to talk to people. `print()` is the simplest way to show results, messages and debugging information.

---

## 3. When should I use it?

Use `print()` to display results, show messages, debug code (print values to see what is happening), and write simple output to files or the terminal.

---

## 4. How does it work?

### Printing many values

```python
print("a", "b", "c")        # a b c  (separated by a space)
print(1, 2, 3)              # 1 2 3
```

### Different types

`print()` converts every value to text using `str()`.

```python
print(3.14, True, None, [1, 2], {"a": 1})
```

Output:

```text
3.14 True None [1, 2] {'a': 1}
```

### Ending and separating

```python
print("a", "b", sep="-")     # a-b
print("Loading", end="...")  # no new line
print("done")                # Loading...done
```

### Empty print

```python
print()                      # blank line
```

### Printing to a file or error stream

```python
import sys

print("Error!", file=sys.stderr)

with open("log.txt", "w") as f:
    print("Saved to file", file=f)
```

### Return value

`print()` returns `None`.

---

## 5. Syntax and rules

```text
print(*objects, sep=' ', end='\n', file=sys.stdout, flush=False)
```

- `*objects`: any number of values.
- `sep`: text between values (default one space).
- `end`: text after the last value (default new line).
- `file`: where to write (default screen).
- `flush`: force immediate output.

---

## 6. Parameters and return values

| Parameter | Default | Meaning |
|---|---|---|
| `*objects` | none | Values to print |
| `sep` | `" "` | Separator |
| `end` | `"\n"` | Ending |
| `file` | `sys.stdout` | Output target |
| `flush` | `False` | Flush the buffer |

Returns `None`.

---

## 7. My practical examples

### Example 1: Multiplication table

```python
n = 5
for i in range(1, 4):
    print(n, "x", i, "=", n * i)
```

### Example 2: Progress on one line

```python
import time

for i in range(3):
    print(i, end=" ", flush=True)
    time.sleep(0.2)
print()
```

### Example 3: Debug print

```python
total = 0
for n in [4, 6]:
    total += n
    print("DEBUG:", n, total)
```

### Example 4: Practice

Print a small receipt with item names and prices aligned using tabs.

---

## 8. Common mistakes

### Mistake 1: Forgetting the brackets

`print "hi"` is Python 2 and fails.

### Mistake 2: Printing instead of returning

A function that prints returns `None`; use `return` for results.

### Mistake 3: Mixing text and numbers with `+`

Use commas or an f-string.

---

## 9. Edge cases

### 1. Buffering

Output may be delayed unless `flush=True`.

### 2. Unicode errors

Some terminals cannot show some characters.

### 3. `print(print())` prints an empty line, then `None`

Because `print` returns `None`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| input() | Reading from the user |
| sep / end / file / flush | print parameters |
| F-Strings | Easy formatted output |
| sys.stdout | Standard output stream |
| logging | Better than print for real programs |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use all print parameters.
- [ ] I can print to a file.
- [ ] I know print returns None.
