---
title: "readline()"
type: python-method
level: 4
topic: 19
tags: [readline]
---

## 1. What is it?

**`readline()` reads one line from the file, including the newline character at the end. It returns an empty string at the end of the file.**

```python
with open("lines.txt", encoding="utf-8") as f:
    first = f.readline()
    second = f.readline()
```

---

## 2. Why does it exist?

Processing a file one line at a time uses little memory and fits line-based formats like logs.

---

## 3. When should I use it?

Use it to read a header line or to process lines in a `while` loop. For most cases `for line in f:` is simpler.

---

## 4. How does it work?

```python
with open("lines.txt", "w", encoding="utf-8") as f:
    f.write("one\ntwo\nthree")

with open("lines.txt", encoding="utf-8") as f:
    print(repr(f.readline()))      # 'one\n'
    print(repr(f.readline(2)))     # 'tw'   (at most 2 characters)
    print(repr(f.readline()))      # 'o\n'
    print(repr(f.readline()))      # 'three'
    print(repr(f.readline()))      # ''     (end)
```

### Loop with readline

```python
with open("lines.txt", encoding="utf-8") as f:
    while True:
        line = f.readline()
        if not line:
            break
        print(line.rstrip("\n"))
```

### Walrus version

```python
with open("lines.txt", encoding="utf-8") as f:
    while line := f.readline():
        print(line.strip())
```

### Better

```python
for line in f:
    print(line.rstrip())
```

### Blank lines

A blank line returns `"\n"` (not empty), so `if not line` only detects end of file.

---

## 5. Syntax and rules

```text
file.readline(size=-1)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Header

```python
with open("lines.txt", encoding="utf-8") as f:
    header = f.readline().strip()
    print(header)
```

### Example 2: Count lines

```python
with open("lines.txt", encoding="utf-8") as f:
    n = 0
    while f.readline():
        n += 1
print(n)
```

### Example 3: Partial line

```python
with open("lines.txt", encoding="utf-8") as f:
    print(f.readline(2))
```

### Example 4: Practice

Read the first three lines of a file with `readline()` and print them with numbers.

---

## 8. Common mistakes

### Mistake 1: Not stripping the newline.

### Mistake 2: Testing `if line == ""` for blank lines.

### Mistake 3: Using `readline` loops when `for line in f` is simpler.

---

## 9. Edge cases

### 1. `size` limits characters per call.

### 2. Last line may lack a newline.

### 3. Mixing `readline()` and iteration works (shared pointer) in Python 3.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| read() / readlines() | Other methods |
| for Loop (Level 02) | Iterating a file |
| strip() (Level 02) | Remove newlines |
| File Pointers | Position |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read lines one by one.
- [ ] I know the end-of-file signal.
