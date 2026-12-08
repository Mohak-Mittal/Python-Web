---
title: "Iterable Protocol"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**An iterable is any object that can hand out an iterator when asked, which is what lets `for` loops work on it.**

```python
for ch in "abc":
    print(ch)
```

```text
a
b
c
```

---

## 2. Why does it exist?
Loops, `list()`, `sum()`, unpacking and `in` all need to walk through values one at a time. The iterable protocol is the single contract they share, so one `for` loop works on lists, strings, files and dicts alike.

---

## 4. How does it work?
An object is iterable if it defines `__iter__()` returning an iterator, or the older `__getitem__()` that accepts 0, 1, 2… until `IndexError`.

```python
class Countdown:
    def __init__(self, start): self.start = start
    def __iter__(self):
        return iter(range(self.start, 0, -1))

print(list(Countdown(3)))
print(hasattr([1], "__iter__"), hasattr(5, "__iter__"))
```

```text
[3, 2, 1]
True False
```
> 🧠 **Remember:** `for x in thing` really means "call `iter(thing)`, then keep calling `next()` on the result".

---

## 7. My practical examples
### Example 4: Practice
Make a `Playlist` class holding song names that can be looped over with `for`.

---

## 8. Common mistakes
### Mistake 1: Thinking `__next__` belongs on the iterable
Put `__iter__` on the iterable; `__next__` belongs on the iterator it returns.

### Mistake 2: Iterating over an int
`for i in 5` raises `TypeError: 'int' object is not iterable`. Use `range(5)`.

---

## 10. Related concepts
- Iterator Protocol: what `__iter__` must return
- `iter()`: the function that calls `__iter__`
- `collections.abc.Iterable`: lets you test with `isinstance`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
