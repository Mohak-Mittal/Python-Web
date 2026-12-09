---
title: "Print Debugging"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**Print debugging means adding `print` lines to see values and the order of execution.**

```python
def total(items):
    s = 0
    for x in items:
        print(f"DEBUG x={x!r} s={s}")
        s += x
    return s
print(total([1, 2, 3]))
```

```text
DEBUG x=1 s=0
DEBUG x=2 s=1
DEBUG x=3 s=3
6
```

---

## 2. Why does it exist?
It's quick and works anywhere. Use `!r` to see exact values (quotes reveal strings versus numbers) and print labels so lines are easy to find.

---

## 4. How does it work?
For long-term use switch to `logging`, which can be switched off. `print(..., file=sys.stderr)` keeps debug text out of normal output.
> 💡 **Tip:** `print(f"{x=}")` (3.8+) prints name and value together.

---

## 8. Common mistakes
### Mistake 1: Leaving debug prints in code
Remove them or convert to logging.

---

## 10. Related concepts
- Logging for Debugging
- pdb
- breakpoint()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
