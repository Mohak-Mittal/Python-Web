---
title: "Multiple Context Managers"
type: python-concept
level: 6
topic: 28
tags: []
---

## 1. What is it?
**One `with` statement can manage several context managers, separated by commas, entered left to right.**

```python
from contextlib import contextmanager

@contextmanager
def tag(name):
    print("open", name)
    yield
    print("close", name)

with tag("a"), tag("b"):
    print("body")
```

```text
open a
open b
body
close b
close a
```

---

## 2. Why does it exist?
It avoids deep indentation when you need two or more resources, such as input and output files.

---

## 4. How does it work?
They exit in **reverse** order. Python 3.10+ allows parentheses around the list for tidy multiline formatting:
```python
with (open("a.txt") as a,
      open("b.txt", "w") as b):
    b.write(a.read())
```

---

## 8. Common mistakes
### Mistake 1: Assuming they exit left to right
Exit order is reversed.

---

## 10. Related concepts
- Nested Context Managers
- `ExitStack`
- File Handling

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
