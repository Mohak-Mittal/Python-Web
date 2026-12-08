---
title: "ClassVar"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`ClassVar[T]` marks a class attribute shared by all instances, not meant to be set on instances.**

```python
from typing import ClassVar, get_type_hints

class Counter:
    total: ClassVar[int] = 0
    name: str = "x"

print(get_type_hints(Counter))
```

```text
{'total': typing.ClassVar[int], 'name': <class 'str'>}
```

---

## 2. Why does it exist?
It separates "shared class data" from "per-instance fields". Dataclasses use it to skip class-level fields.

---

## 4. How does it work?
```python
from dataclasses import dataclass, fields
from typing import ClassVar

@dataclass
class P:
    x: int
    count: ClassVar[int] = 0

print([f.name for f in fields(P)])
```

```text
['x']
```
A checker flags `instance.total = 1` for a `ClassVar`.

---

## 8. Common mistakes
### Mistake 1: Forgetting `ClassVar` in a dataclass
A bare `count: int = 0` becomes an `__init__` field.

---

## 10. Related concepts
- Final
- Variable Annotations
- Generic Classes

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
