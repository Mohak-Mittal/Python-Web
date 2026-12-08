---
title: "Decorator Factories"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**A decorator factory is a function that returns a decorator, letting you customise it with arguments.**

```python
def limit(max_len):
    def deco(fn):
        def w(s):
            return fn(s)[:max_len]
        return w
    return deco

@limit(5)
def say(s): return s

print(say("abcdefghij"))
```

```text
abcde
```

---

## 2. Why does it exist?
Reuse one decorator pattern for many configurations: `@limit(5)`, `@limit(50)`.

---

## 4. How does it work?
Calling the factory gives you decorators you can store: `short = limit(5)` then `@short` on many functions.

```python
def limit(n):
    return lambda fn: (lambda s: fn(s)[:n])
short = limit(3)

@short
def a(s): return s
print(a("python"))
```

```text
pyt
```

---

## 8. Common mistakes
### Mistake 1: Using the factory without calling it
`@limit` hands the function to the factory as `max_len`.

---

## 10. Related concepts
- Decorators with Arguments
- Parameterized Decorators
- Nested Decorators

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
