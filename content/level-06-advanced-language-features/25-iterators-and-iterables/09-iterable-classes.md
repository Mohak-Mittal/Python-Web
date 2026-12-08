---
title: "Iterable Classes"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**An iterable class defines `__iter__` and returns a fresh iterator each time, so it can be looped over repeatedly.**

```python
class Team:
    def __init__(self, *names): self.names = names
    def __iter__(self):
        yield from self.names

t = Team("Ada", "Linus")
print(list(t), list(t))
```

```text
['Ada', 'Linus'] ['Ada', 'Linus']
```

---

## 2. Why does it exist?
Containers should be re-iterable like lists. Returning a new iterator each call gives that for free.

---

## 4. How does it work?
The easiest `__iter__` is a generator (using `yield`) or `return iter(self._items)`.

```python
class Bag:
    def __init__(self): self._items = []
    def add(self, x): self._items.append(x); return self
    def __iter__(self): return iter(self._items)
    def __len__(self): return len(self._items)

b = Bag().add("a").add("b")
print(list(b), len(b), "a" in b)
```

```text
['a', 'b'] 2 True
```
`in` works automatically because iteration is a fallback for membership tests.

---

## 8. Common mistakes
### Mistake 1: Making `__iter__` return `self` for a container
Looping twice then yields nothing the second time.

---

## 10. Related concepts
- Custom Iterators
- Re-Iterable Objects
- `collections.abc.Iterable`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
