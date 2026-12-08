---
title: "Lazy Generation"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**Lazy generation means values are computed only at the moment they are requested.**

```python
def noisy():
    for i in range(3):
        print("making", i)
        yield i

for v in noisy():
    print("using", v)
```

```text
making 0
using 0
making 1
using 1
making 2
using 2
```

---

## 2. Why does it exist?
Work is interleaved with consumption, and you can stop early without paying for unused values.

---

## 4. How does it work?
```python
def naturals():
    n = 0
    while True:
        yield n
        n += 1

from itertools import islice
print(list(islice(naturals(), 5)))
```

```text
[0, 1, 2, 3, 4]
```
An infinite generator is fine as long as the consumer limits itself.

---

## 8. Common mistakes
### Mistake 1: Putting an infinite generator in `list()` or `sorted()`
These try to consume everything and never finish.

---

## 10. Related concepts
- Lazy Iteration
- Infinite Iterators
- Generator Pipelines

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
