---
title: "Iterator"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Iterator[T]` hints an object that produces items one at a time through `__next__` and returns itself from `__iter__`.**

```python
from collections.abc import Iterator

def counter(n: int) -> Iterator[int]:
    i = 0
    while i < n:
        yield i
        i += 1

it = counter(3)
print(next(it), list(it))
```

```text
0 [1, 2]
```

---

## 2. Why does it exist?
Use it to describe values you can call `next()` on, such as results of `iter()`, files and generator functions.

---

## 4. How does it work?
Every `Iterator` is an `Iterable` but not the reverse: a list is iterable, not an iterator. Generator functions are often annotated `Iterator[T]` when you don't use `send`.
```python
from collections.abc import Iterator, Iterable
print(isinstance(iter([1]), Iterator), isinstance([1], Iterator), isinstance([1], Iterable))
```

```text
True False True
```

---

## 8. Common mistakes
### Mistake 1: Using `Iterator[int]` for a list parameter
`next([1])` fails; use `Iterable[int]`.

---

## 10. Related concepts
- Iterable
- Generator
- Callable

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
