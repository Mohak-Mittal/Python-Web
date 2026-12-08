---
title: "from __future__ import annotations"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`from __future__ import annotations` makes all hints in a module lazy strings, so forward references work unquoted.**

```python
from __future__ import annotations
from dataclasses import dataclass

@dataclass
class Tree:
    left: Tree | None = None
    right: Tree | None = None

print(Tree().left, Tree.__annotations__["left"])
```

```text
None Tree | None
```

---

## 2. Why does it exist?
Put it at the very top of a file when hints refer to classes defined later or to circular imports. It also lets you use newer hint syntax in annotations on older Pythons.

---

## 4. How does it work?
It affects only annotations, not other code. It must be the first statement (after the docstring and comments). Libraries that read hints at runtime must resolve strings.
> 💡 **Tip:** it is harmless in new code, but runtime-hint libraries need `get_type_hints()`.

---

## 8. Common mistakes
### Mistake 1: Placing it after other imports
It is a `SyntaxError` if it isn't first.

---

## 10. Related concepts
- Postponed Annotations
- Forward References
- Annotation Evaluation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
