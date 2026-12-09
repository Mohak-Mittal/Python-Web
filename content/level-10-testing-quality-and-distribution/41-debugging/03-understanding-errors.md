---
title: "Understanding Errors"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**Errors fall into three families: syntax errors (code can't be parsed), runtime exceptions (crash while running) and logic errors (wrong result, no crash).**

```python
for code in ("1 +", "int('x')", "sum([1, 2]) / 2"):
    try:
        print(code, "->", eval(code))
    except SyntaxError as e:
        print(code, "-> SyntaxError")
    except ValueError as e:
        print(code, "-> ValueError")
```

```text
1 + -> SyntaxError
int('x') -> ValueError
sum([1, 2]) / 2 -> 1.5
```

---

## 2. Why does it exist?
Syntax errors are caught before the program starts. Runtime exceptions have names (`TypeError`, `KeyError`) that tell you what went wrong. Logic errors are the hardest: nothing complains.

---

## 4. How does it work?
Logic errors need tests or careful checks of intermediate values, e.g. an off-by-one in `range(len(x) - 1)`.
> 🧠 **Remember:** the exception name is half the diagnosis.

---

## 8. Common mistakes
### Mistake 1: Ignoring the exception type
`KeyError` and `IndexError` have different fixes.

---

## 10. Related concepts
- Reading Tracebacks
- Built-in Exceptions
- Testing Fundamentals

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
