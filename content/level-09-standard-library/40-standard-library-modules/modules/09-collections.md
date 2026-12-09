---
title: "collections"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`collections` has specialised containers: `Counter`, `defaultdict`, `deque`, `namedtuple`, `OrderedDict` and `ChainMap`.**

```python
from collections import Counter, defaultdict, deque, namedtuple
print(Counter("banana").most_common(2))
d = defaultdict(list); d["a"].append(1); print(dict(d))
q = deque([1, 2, 3], maxlen=3); q.append(4); print(q)
P = namedtuple("P", "x y"); print(P(1, 2))
```

```text
[('a', 3), ('n', 2)]
{'a': [1]}
deque([2, 3, 4], maxlen=3)
P(x=1, y=2)
```

---

## 2. Why does it exist?
They solve everyday jobs: counting items, grouping, queues with fast ends, and light records.

---

## 4. How does it work?
`deque` pops from both ends in O(1) (lists are O(n) at the front). `Counter` supports `+`, `-`, and `most_common`. `ChainMap` layers dicts.
> 💡 **Tip:** use `Counter(words)` instead of a manual counting loop.

---

## 8. Common mistakes
### Mistake 1: Using `list.pop(0)` for a queue
Use `collections.deque`.

---

## 10. Related concepts
- collections.abc
- heapq
- queue

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
