---
title: "Mapping"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Mapping[K, V]` is the hint for any read-only key-to-value container, such as `dict` or `MappingProxyType`.**

```python
from collections.abc import Mapping
from types import MappingProxyType

def count(m: Mapping[str, int]) -> int:
    return sum(m.values())

print(count({"a": 1}), count(MappingProxyType({"b": 2})))
```

```text
1 2
```

---

## 2. Why does it exist?
It documents that your function only reads the mapping and accepts many types, making it friendlier than `dict`.

---

## 4. How does it work?
`Mapping` offers `[]`, `get`, `keys`, `items`, `in`, `len` but no assignment. It is covariant in the value type and invariant in the key type. Use `MutableMapping` when you write.
```python
from collections.abc import Mapping
print(isinstance({}, Mapping), isinstance([], Mapping))
```

```text
True False
```

---

## 8. Common mistakes
### Mistake 1: Mutating a `Mapping` parameter
Checkers flag `m["k"] = 1`; use `MutableMapping` or `dict`.

---

## 10. Related concepts
- dict[str, int]
- Sequence
- TypedDict

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
