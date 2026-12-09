---
title: "Reference Cycles"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**A reference cycle is when objects refer to each other so their counts never reach zero by themselves.**

```python
import gc
class Node:
    def __init__(self): self.other = None

a, b = Node(), Node()
a.other, b.other = b, a
del a, b
print(gc.collect() >= 2)
```

```text
True
```

---

## 2. Why does it exist?
Plain counting can't free `a` and `b`: each keeps the other alive. The cycle collector finds such isolated groups and frees them.

---

## 4. How does it work?
Cycles are common in trees with parent links, graphs, and callbacks. Break them with `weakref` or by clearing references when done.
> 💡 **Tip:** use a weak reference for the "back" link of a parent/child pair.

---

## 8. Common mistakes
### Mistake 1: Assuming `del` frees a cycle at once
It waits for the collector.

---

## 10. Related concepts
- Circular References
- Garbage Collection
- Weak References

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
