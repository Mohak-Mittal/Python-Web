---
title: "with Statement"
type: python-concept
level: 4
topic: 19
tags: [with-statement]
---

## 1. What is it?

**The `with` statement opens a resource, runs a block, and closes the resource automatically, even if an error happens.**

```python
with open("data.txt", encoding="utf-8") as f:
    text = f.read()
# f is closed here
```

---

## 2. Why does it exist?

Manual `close()` is easy to forget and skipped on errors. `with` guarantees cleanup.

---

## 3. When should I use it?

Use `with` for files, locks, connections, temporary directories and anything that must be released.

---

## 4. How does it work?

### How it works

`with expr as name:` calls `expr.__enter__()` (result bound to `name`) and finally `expr.__exit__()`, which closes the file.

### Several files

```python
with open("in.txt", encoding="utf-8") as src, open("out.txt", "w", encoding="utf-8") as dst:
    for line in src:
        dst.write(line.upper())
```

### Equivalent try/finally

```python
f = open("data.txt", encoding="utf-8")
try:
    text = f.read()
finally:
    f.close()
```

### Beyond files

```python
import threading, tempfile
lock = threading.Lock()
with lock:
    ...
with tempfile.TemporaryDirectory() as d:
    ...
```

### Exceptions still propagate

```python
try:
    with open("missing.txt") as f:
        pass
except FileNotFoundError:
    print("not found")       # the `with` never starts
```

### After the block

```python
print(f.closed)              # True
```

---

## 5. Syntax and rules

```text
with open(path) as f:
    ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Closed afterwards

```python
with open("w.txt", "w", encoding="utf-8") as f:
    f.write("x")
print(f.closed)
```

### Example 2: Two files

```python
with open("a.txt", "w") as a, open("b.txt", "w") as b:
    a.write("A"); b.write("B")
```

### Example 3: Error inside

```python
try:
    with open("w.txt", "w") as f:
        raise ValueError("oops")
except ValueError:
    print(f.closed)
```

### Example 4: Practice

Copy a file line by line into another using one `with` statement.

---

## 8. Common mistakes

### Mistake 1: Using the file after the block.

### Mistake 2: Opening files without `with`.

### Mistake 3: Nested `with` when one line suffices.

---

## 9. Edge cases

### 1. Parenthesised multi-item `with` works in 3.10+.

### 2. `contextlib` helps build your own.

### 3. `__exit__` receives exception information.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Closing Files | Why |
| finally Clause | The long form |
| Context Managers (Level 06) | How it works |
| open() | Returns a context manager |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I use `with` for all file handling.
- [ ] I can open multiple resources.
