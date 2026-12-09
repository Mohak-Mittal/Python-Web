---
title: "input()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`input(prompt)` reads a line from the keyboard and returns it as a string.**

```python
name = input("Your name: ")
age = int(input("Age: "))
print(f"{name} will be {age + 1} next year")
```

---

## 2. Why does it exist?
It always returns text, so convert with `int()` or `float()`. It waits until the user presses Enter.

---

## 4. How does it work?
Wrap conversion in `try/except ValueError` to handle bad input. At end of input (Ctrl+D) it raises `EOFError`.
> ⚠️ **Watch out:** never `eval(input())`.

---

## 8. Common mistakes
### Mistake 1: Forgetting the conversion
`"5" + 1` raises `TypeError`.

---

## 10. Related concepts
- print()
- int()
- eval()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
