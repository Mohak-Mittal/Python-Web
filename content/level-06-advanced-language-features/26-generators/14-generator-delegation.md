---
title: "Generator Delegation"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**Generator delegation is a generator handing part of its work to a sub-generator using `yield from`.**

```python
def letters():
    yield "a"
    yield "b"

def numbers():
    yield 1
    yield 2

def combo():
    yield from letters()
    yield from numbers()

print(list(combo()))
```

```text
['a', 'b', 1, 2]
```

---

## 2. Why does it exist?
You split big producers into small, reusable pieces, and recursion becomes natural.

---

## 4. How does it work?
```python
def walk(tree):
    if isinstance(tree, list):
        for sub in tree:
            yield from walk(sub)
    else:
        yield tree

print(list(walk([1, [2, [3, 4]], 5])))
```

```text
[1, 2, 3, 4, 5]
```
`send()` and `throw()` are forwarded to the sub-generator automatically.

---

## 8. Common mistakes
### Mistake 1: Using `for ... yield` and expecting `send()` to work
Only `yield from` forwards sent values.

---

## 10. Related concepts
- `yield from`
- Generator Pipelines
- Recursion

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
