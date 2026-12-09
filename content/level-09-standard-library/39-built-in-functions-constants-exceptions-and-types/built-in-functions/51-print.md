---
title: "print()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`print(*objects, sep=" ", end="\n", file=sys.stdout)` writes text to the screen or a file.**

```python
print("a", "b", "c")
print("a", "b", sep="-")
print("no newline", end="|")
print("next")
import sys
print("to stderr", file=sys.stderr)
```

```text
a b c
a-b
no newline|next
```

---

## 2. Why does it exist?
It converts every object with `str()` and joins them with `sep`. Use `flush=True` to show output at once in long-running programs.

---

## 6. Parameters and return values
### Parameters and returns
- `*objects`, `sep`, `end`, `file`, `flush`.
- Returns `None`.
> 💡 **Tip:** `print(*items, sep="\n")` prints one per line.

---

## 8. Common mistakes
### Mistake 1: Using `print` for logs in libraries
Use the `logging` module.

---

## 10. Related concepts
- input()
- repr()
- format()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
