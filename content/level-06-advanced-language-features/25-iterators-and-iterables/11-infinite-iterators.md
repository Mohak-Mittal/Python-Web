---
title: "Infinite Iterators"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**An infinite iterator never raises `StopIteration`; you must stop consuming it yourself.**

```python
from itertools import count, cycle, islice
print(list(islice(count(10, 5), 4)))
print(list(islice(cycle("ab"), 5)))
```

```text
[10, 15, 20, 25]
['a', 'b', 'a', 'b', 'a']
```

---

## 2. Why does it exist?
Endless streams (ids, retries, round-robin) are natural when values are lazy. You pair them with something that limits them.

---

## 4. How does it work?
`itertools` offers `count()`, `cycle()` and `repeat()`. Limit with `islice`, `zip` against a finite sequence, or `takewhile`.

```python
from itertools import count, takewhile
print(list(takewhile(lambda n: n < 20, (n * n for n in count()))))
```

```text
[0, 1, 4, 9, 16]
```

---

## 8. Common mistakes
### Mistake 1: Calling `list()` on an infinite iterator
It never returns and eats memory. Always limit first.

---

## 10. Related concepts
- Lazy Iteration
- Generator Functions
- `itertools`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
