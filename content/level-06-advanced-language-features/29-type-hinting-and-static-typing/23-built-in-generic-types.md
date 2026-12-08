---
title: "Built-in Generic Types"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Since Python 3.9 built-in containers like `list`, `dict`, `set` and `tuple` can be subscripted directly, e.g. `list[int]`, as generic hints.**

```python
nums: list[int] = [1, 2]
ages: dict[str, int] = {"ada": 36}
print(list[int], dict[str, int])
print(type(list[int]))
```

```text
list[int] dict[str, int]
<class 'types.GenericAlias'>
```

---

## 2. Why does it exist?
Before 3.9 you imported `typing.List`, `typing.Dict` and so on. Now the real classes work, so no extra import is needed.

---

## 4. How does it work?
Also generic in 3.9+: `collections.deque`, `collections.abc.Sequence`, `Mapping`, `Iterable`, `type`, `re.Pattern` and more. Subscripting does nothing special at runtime; it creates a `types.GenericAlias`.
```python
x = list[int]
print(x.__origin__, x.__args__)
print(isinstance([1], list))
```

```text
<class 'list'> (<class 'int'>,)
True
```
> ⚠️ **Watch out:** `isinstance([1], list[int])` raises `TypeError`; check against the bare class.

---

## 8. Common mistakes
### Mistake 1: Using `typing.List` in new code
Use `list[int]`.

---

## 10. Related concepts
- list[int]
- dict[str, int]
- Sequence

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
