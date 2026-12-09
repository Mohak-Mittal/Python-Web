---
title: "map()"
type: python-method
level: 8
topic: 38
tags: []
---

## 1. What is it?
**`executor.map(fn, iterable)` runs `fn` on each item concurrently and yields results in input order.**

```python
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(3) as ex:
    print(list(ex.map(lambda n: n * n, range(6))))
```

```text
[0, 1, 4, 9, 16, 25]
```

---

## 2. Why does it exist?
It's the simplest parallel loop. If one job raises, the exception appears when you reach that item in the results.

---

## 6. Parameters and return values
### Parameters and returns
- `fn`: callable taking one item.
- `*iterables`: one or more iterables.
- `timeout`, `chunksize` (processes only).
- Returns an iterator of results.
> 🧠 **Remember:** results come back in input order, even if finished out of order.

---

## 8. Common mistakes
### Mistake 1: Not consuming the iterator
Errors only surface when you read the results.

---

## 10. Related concepts
- submit()
- as_completed()
- Executors

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
