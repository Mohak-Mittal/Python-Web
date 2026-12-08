---
title: "Postponed Annotations"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Postponed annotations store hints as strings instead of evaluating them when the function or class is defined.**

```python
from __future__ import annotations

class Node:
    def link(self, other: Node) -> Node:
        return other

print(Node.link.__annotations__)
```

```text
{'other': 'Node', 'return': 'Node'}
```

---

## 2. Why does it exist?
They remove the need to quote forward references and avoid import-time cost. Tools then resolve the strings later with `get_type_hints`.

---

## 4. How does it work?
PEP 563 introduced this behavior, opt-in via a future import. Python 3.14 replaced it with a different lazy mechanism, so it is mostly a transition tool now.
> 🧠 **Remember:** annotations become strings; use `get_type_hints()` to read real types.

---

## 8. Common mistakes
### Mistake 1: Reading `__annotations__` and expecting objects
You get strings, so libraries that inspect hints must resolve them.

---

## 10. Related concepts
- from __future__ import annotations
- Annotation Evaluation
- get_type_hints()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
