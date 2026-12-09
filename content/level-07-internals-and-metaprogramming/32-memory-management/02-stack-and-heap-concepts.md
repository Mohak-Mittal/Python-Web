---
title: "Stack and Heap Concepts"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**The stack holds call frames and local bookkeeping; the heap holds the objects themselves.**

```python
def f():
    items = [1, 2, 3]   # the list lives on the heap
    return items        # the name 'items' lives in the frame

a = f()
print(a)
```

```text
[1, 2, 3]
```

---

## 2. Why does it exist?
In CPython all Python objects live on the heap, and variables are just references. Frames (one per function call) hold those references and are freed when the call ends.

---

## 4. How does it work?
A deep recursion fills the call stack (`RecursionError`), while big data fills the heap (`MemoryError`). Returning an object from a function is cheap: only a reference moves.
> 💡 **Tip:** objects outlive the function that created them if you return or store them.

---

## 8. Common mistakes
### Mistake 1: Believing local variables hold values
They hold references to heap objects.

---

## 10. Related concepts
- Object Allocation
- Python Memory Management
- Object Lifetime

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
