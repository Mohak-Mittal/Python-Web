---
title: "Generator Iteration"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**You consume a generator with `for`, `next()`, `list()`, unpacking, or any function that accepts an iterable.**

```python
def g():
    yield from "xyz"

a, b, c = g()
print(a, b, c)
print(next(iter(g())))
```

```text
x y z
x
```

---

## 2. Why does it exist?
Knowing the options tells you what is lazy (`for`, `next`) and what drains everything (`list`, `sorted`).

---

## 4. How does it work?
```python
def g():
    yield 3
    yield 1
    yield 2

print(sorted(g()), max(g()), sum(g()))
first, *rest = g()
print(first, rest)
```

```text
[1, 2, 3] 3 6
3 [1, 2]
```
Each of those starts a fresh pass because `g()` creates a new generator.

---

## 8. Common mistakes
### Mistake 1: Consuming with `next()` then calling `list()`
`list()` only gets the remaining items.

---

## 10. Related concepts
- Iterator Exhaustion
- `next()`
- Generator Objects

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
