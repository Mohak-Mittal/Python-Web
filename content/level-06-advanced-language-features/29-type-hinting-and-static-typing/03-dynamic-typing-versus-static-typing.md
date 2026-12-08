---
title: "Dynamic Typing versus Static Typing"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Dynamic typing checks types while the program runs; static typing checks them beforehand from the source.**

```python
def f(x):
    return x + 1

print(f(1))
try:
    print(f("a"))
except TypeError as e:
    print("runtime error:", e)
```

```text
2
runtime error: can only concatenate str (not "int") to str
```

---

## 2. Why does it exist?
Dynamic typing is flexible and quick to write; static checking gives early feedback on bigger code bases. Python lets you mix both.

---

## 4. How does it work?
In Python, *values* carry types, names do not: `x = 1` then `x = "a"` is fine. With hints, a checker would flag the rebinding but the runtime would not.
```python
x = 1
x = "now a string"
print(type(x).__name__)
```

```text
str
```
> 🧠 **Remember:** dynamic = error found when the line runs; static = error found before running.

---

## 8. Common mistakes
### Mistake 1: Calling Python "untyped"
Python is strongly and dynamically typed: `1 + "a"` fails, it does not coerce.

---

## 10. Related concepts
- Static Typing
- Type Hinting
- Type Inference

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
