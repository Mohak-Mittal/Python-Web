---
title: "StopIteration"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**`StopIteration` is the exception an iterator raises to say there are no more values.**

```python
it = iter([])
try:
    next(it)
except StopIteration:
    print("exhausted")
```

```text
exhausted
```

---

## 2. Why does it exist?
It is the signal `for` loops listen for, so the loop can end quietly rather than crash.

---

## 4. How does it work?
`for` catches it internally. Raising it inside a generator body is turned into `RuntimeError` since Python 3.7 (PEP 479), so end a generator with `return`.

```python
def bad():
    yield 1
    raise StopIteration

try:
    list(bad())
except RuntimeError as e:
    print("RuntimeError:", e)
```

```text
RuntimeError: generator raised StopIteration
```

---

## 8. Common mistakes
### Mistake 1: Swallowing it in a `while True` loop
A bare `except:` hides the end signal and loops forever.

---

## 10. Related concepts
- `next()`
- Generator Return Values
- StopIteration.value

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
