---
title: "Forward References"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A forward reference is a type written as a string (or lazily) because the name isn't defined yet when the hint is read.**

```python
class Node:
    def __init__(self, nxt: "Node | None" = None):
        self.nxt = nxt

n = Node(Node())
print(Node.__init__.__annotations__)
```

```text
{'nxt': 'Node | None'}
```

---

## 2. Why does it exist?
Inside a class body, the class's own name doesn't exist yet. Quoting the hint tells tools to resolve it later.

---

## 4. How does it work?
Alternatives: `from __future__ import annotations` makes every hint lazy; Python 3.14 makes hints lazy by default (PEP 649). `typing.get_type_hints()` resolves strings.
> 💡 **Tip:** `Self` often removes the need for a quoted class name.

---

## 8. Common mistakes
### Mistake 1: Using the class name unquoted in its own signature
Without quotes or the future import, an unresolved name can raise `NameError` when the function is defined.

---

## 10. Related concepts
- Postponed Annotations
- from __future__ import annotations
- Self

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
