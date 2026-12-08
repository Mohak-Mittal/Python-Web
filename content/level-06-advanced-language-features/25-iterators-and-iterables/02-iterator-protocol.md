---
title: "Iterator Protocol"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**An iterator is an object with `__next__()` that returns the next value and raises `StopIteration` when it runs out.**

```python
it = iter([10, 20])
print(next(it), next(it))
try:
    next(it)
except StopIteration:
    print("done")
```

```text
10 20
done
```

---

## 2. Why does it exist?
Iterators hold the "where am I?" state so a loop can pause and resume. That makes lazy, one-at-a-time processing possible without loading everything into memory.

---

## 4. How does it work?
An iterator needs two methods: `__next__()` and `__iter__()` returning `self`. The second lets iterators be used directly in `for` loops.

```python
class Evens:
    def __init__(self): self.n = 0
    def __iter__(self): return self
    def __next__(self):
        self.n += 2
        if self.n > 6: raise StopIteration
        return self.n

print(list(Evens()))
```

```text
[2, 4, 6]
```
> 💡 **Tip:** an iterator is *used up* after one pass. A fresh one comes from calling `iter()` on the iterable again.

---

## 7. My practical examples
### Example 4: Practice
Write an iterator class `Squares(limit)` that yields 1, 4, 9… while the square is at most `limit`.

---

## 8. Common mistakes
### Mistake 1: Forgetting `return self` in `__iter__`
The object then fails when used in a `for` loop.

### Mistake 2: Never raising `StopIteration`
The loop never ends.

---

## 10. Related concepts
- Iterable: produces iterators
- `next()`: pulls one value
- Generators: iterators written with `yield`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
