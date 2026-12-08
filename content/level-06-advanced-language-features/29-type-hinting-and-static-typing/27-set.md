---
title: "set"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`set[str]` hints a set of strings; `frozenset[str]` hints its immutable cousin.**

```python
tags: set[str] = {"a", "b"}
frozen: frozenset[int] = frozenset({1, 2})

def union_all(a: set[int], b: set[int]) -> set[int]:
    return a | b

print(sorted(union_all({1}, {2})))
print(set[str].__origin__)
```

```text
[1, 2]
<class 'set'>
```

---

## 2. Why does it exist?
It tells the checker the element type, so `tags.add(1)` gets flagged.

---

## 4. How does it work?
An empty `{}` is a dict, so annotate an empty set explicitly: `s: set[int] = set()`. Elements must be hashable, which hints do not check. Use `AbstractSet[int]` (or `collections.abc.Set`) to accept both set and frozenset read-only.
```python
s: set[int] = set()
s.add(1)
print(s, type({}))
```

```text
{1} <class 'dict'>
```

---

## 8. Common mistakes
### Mistake 1: Writing `s: set[int] = {}`
That is a dict; use `set()`.

---

## 10. Related concepts
- list[int]
- Built-in Generic Types
- Iterable

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
