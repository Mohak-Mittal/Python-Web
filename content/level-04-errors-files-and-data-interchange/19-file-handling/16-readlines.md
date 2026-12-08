---
title: "readlines()"
type: python-method
level: 4
topic: 19
tags: [readlines]
---

## 1. What is it?

**`readlines()` reads all remaining lines and returns them as a list of strings (each with its newline).**

```python
with open("lines.txt", encoding="utf-8") as f:
    lines = f.readlines()
print(lines)
```

Output (example):

```text
['one\n', 'two\n', 'three']
```

---

## 2. Why does it exist?

Sometimes you need all lines at once: to count, sort, index or reverse them.

---

## 3. When should I use it?

Use it for small to medium files. For big files iterate lazily with `for line in f`.

---

## 4. How does it work?

```python
with open("lines.txt", encoding="utf-8") as f:
    lines = f.readlines()

print(len(lines))
print(lines[0].rstrip("\n"))
print([ln.strip() for ln in lines])
```

### With a hint

```python
f.readlines(hint)       # stop after about `hint` bytes/characters
```

### Alternatives

```python
text = f.read().splitlines()          # no newline characters
lines = list(f)                       # same as readlines()
lines = Path("x.txt").read_text(encoding="utf-8").splitlines()
```

### Sort or reverse

```python
with open("names.txt", encoding="utf-8") as f:
    names = sorted(line.strip() for line in f)
```

### Memory

The whole file is stored in memory: not suitable for multi-gigabyte files.

---

## 5. Syntax and rules

```text
file.readlines(hint=-1)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Last line

```python
from pathlib import Path
Path("lines.txt").write_text("one\ntwo\nthree\n", encoding="utf-8")
with open("lines.txt", encoding="utf-8") as f:
    print(f.readlines()[-1])
```

### Example 2: Clean

```python
with open("lines.txt", encoding="utf-8") as f:
    print([l.strip() for l in f.readlines() if l.strip()])
```

### Example 3: Reverse

```python
with open("lines.txt", encoding="utf-8") as f:
    print("".join(reversed(f.readlines())))
```

### Example 4: Practice

Read a file into a list and write the lines back in sorted order.

---

## 8. Common mistakes

### Mistake 1: Using it on huge files.

### Mistake 2: Forgetting the newline characters.

### Mistake 3: Calling it twice without `seek(0)`.

---

## 9. Edge cases

### 1. `splitlines()` removes newline characters.

### 2. `list(f)` is equivalent.

### 3. `hint` is rarely used.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| read() / readline() | Other methods |
| splitlines() (Level 02) | String version |
| for Loop | Lazy alternative |
| pathlib | `read_text().splitlines()` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read files into lists of lines.
- [ ] I know the memory cost.
