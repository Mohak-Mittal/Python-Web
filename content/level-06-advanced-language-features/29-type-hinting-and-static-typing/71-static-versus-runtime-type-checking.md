---
title: "Static versus Runtime Type Checking"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Static checking finds type errors before running, from the source; runtime checking tests real values while running.**

```python
def double(x: int) -> int:
    return x * 2

print(double("ab"))                # static checker: error; runtime: fine
print(isinstance("ab", int))       # a runtime test
```

```text
abab
False
```

---

## 2. Why does it exist?
They answer different questions. Static tools prove consistency of your own code; runtime tools guard against bad external data.

---

## 4. How does it work?
Use both for robust projects: a checker in CI, validation at the boundaries. Static checking has no runtime cost; runtime checking does.
> 🧠 **Remember:** static = what the code claims; runtime = what the data is.

---

## 8. Common mistakes
### Mistake 1: Relying on hints to reject bad input
Python never enforces them.

---

## 10. Related concepts
- Static Type Checking
- Runtime Type Checking
- Type Hinting

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
