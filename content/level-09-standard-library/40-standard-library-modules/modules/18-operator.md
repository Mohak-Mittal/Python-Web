---
title: "operator"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`operator` exposes Python's operators as functions, such as `add`, `itemgetter`, `attrgetter` and `methodcaller`.**

```python
import operator as op
from functools import reduce
print(op.add(2, 3), reduce(op.mul, [1, 2, 3, 4]))
rows = [("b", 2), ("a", 3)]
print(sorted(rows, key=op.itemgetter(0)), max(rows, key=op.itemgetter(1)))
class P:
    def __init__(self, n): self.n = n
print(sorted([P(2), P(1)], key=op.attrgetter("n"))[0].n)
```

```text
5 24
[('a', 3), ('b', 2)] ('a', 3)
1
```

---

## 2. Why does it exist?
They are faster and clearer than small lambdas, especially as `key=` functions and with `map`/`reduce`.

---

## 4. How does it work?
`itemgetter(1, 2)` returns a tuple; `methodcaller("upper")` calls a method by name.
> 💡 **Tip:** `key=itemgetter("age")` works on dicts too.

---

## 8. Common mistakes
### Mistake 1: Writing `lambda x: x[0]` everywhere
`itemgetter(0)` says the same thing faster.

---

## 10. Related concepts
- functools
- itertools
- sorted()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
