---
title: "Type Hinting"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Type hinting means adding optional labels to code that say what types values should have; Python itself ignores them when running.**

```python
def greet(name: str, times: int = 1) -> str:
    return ("Hi " + name + "! ") * times

print(greet("Ada", 2))
print(greet.__annotations__)
```

```text
Hi Ada! Hi Ada! 
{'name': <class 'str'>, 'times': <class 'int'>, 'return': <class 'str'>}
```

---

## 2. Why does it exist?
Hints are like labels on kitchen jars: nothing stops you putting sugar in the "salt" jar, but readers, editors and checkers can warn you. They make code self-documenting and catch bugs before running.

---

## 4. How does it work?
The hints are stored on the function in `__annotations__`. Tools such as mypy, pyright and IDEs read them; the interpreter never enforces them.
```python
def double(x: int) -> int:
    return x * 2

print(double("ab"))  # wrong hint, still runs
```

```text
abab
```
> 🧠 **Remember:** hints are for tools and humans, not for the interpreter.

---

## 8. Common mistakes
### Mistake 1: Expecting a TypeError
`double("ab")` works fine at runtime; only a static checker complains.

---

## 10. Related concepts
- Static Typing
- Type Annotations
- Static Type Checking

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
