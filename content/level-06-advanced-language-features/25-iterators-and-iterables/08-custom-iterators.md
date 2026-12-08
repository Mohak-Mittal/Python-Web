---
title: "Custom Iterators"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**A custom iterator is a class you write with `__iter__` and `__next__` to control exactly how values are produced.**

```python
class Fib:
    def __init__(self, n): self.n, self.a, self.b = n, 0, 1
    def __iter__(self): return self
    def __next__(self):
        if self.n == 0: raise StopIteration
        self.n -= 1
        self.a, self.b = self.b, self.a + self.b
        return self.a

print(list(Fib(7)))
```

```text
[1, 1, 2, 3, 5, 8, 13]
```

---

## 2. Why does it exist?
Use one when you need state, cleanup or methods beyond what a simple generator offers. For most cases a generator function is shorter.

---

## 4. How does it work?
Keep the state in attributes, advance it in `__next__`, and raise `StopIteration` when done. For reusability, separate the iterable (holds data) from its iterator (holds the position).
> 💡 **Tip:** if the class is only `__iter__` plus `__next__`, a generator function is usually clearer.

---

## 8. Common mistakes
### Mistake 1: Resetting state in `__iter__` while returning self
Two nested loops then fight over one cursor.

---

## 10. Related concepts
- Iterable Classes
- Generator Functions
- Iterator Exhaustion

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
