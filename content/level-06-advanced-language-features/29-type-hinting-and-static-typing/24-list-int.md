---
title: "list[int]"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`list[int]` is a hint for a list whose elements are all `int`.**

```python
def total(xs: list[int]) -> int:
    return sum(xs)

print(total([1, 2, 3]))
print(list[int].__args__)
```

```text
6
(<class 'int'>,)
```

---

## 2. Why does it exist?
It says what the elements are, so the checker knows `xs[0]` is an `int` and rejects `xs.append("a")`.

---

## 4. How does it work?
Lists are mutable, so `list[int]` is *invariant*: a `list[bool]` is not accepted where `list[int]` is expected. If you only read, take `Sequence[int]` or `Iterable[int]`.
```python
def first(xs: list[str] | None = None) -> str:
    return (xs or ["none"])[0]
print(first(), first(["a"]))
```

```text
none a
```

---

## 8. Common mistakes
### Mistake 1: Mutable default `xs: list[int] = []`
Hints do not fix the shared-default trap; use `None`.

---

## 10. Related concepts
- Sequence
- Invariance
- Built-in Generic Types

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
