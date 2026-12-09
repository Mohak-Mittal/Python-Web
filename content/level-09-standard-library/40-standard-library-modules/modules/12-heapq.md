---
title: "heapq"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`heapq` implements a min-heap priority queue on a plain list.**

```python
import heapq
h = []
for n in (5, 1, 8, 3): heapq.heappush(h, n)
print(heapq.heappop(h), h[0])
print(heapq.nsmallest(2, [5, 1, 8, 3]), heapq.nlargest(2, [5, 1, 8, 3]))
tasks = [(2, "write"), (1, "plan")]
heapq.heapify(tasks)
print(heapq.heappop(tasks))
```

```text
1 3
[1, 3] [8, 5]
(1, 'plan')
```

---

## 2. Why does it exist?
The smallest item is always at index 0 and removal costs O(log n). Perfect for schedulers, "top K" and Dijkstra.

---

## 4. How does it work?
For a max-heap, push negative numbers. Tuples sort by the first element, so `(priority, item)` works.
> ⚠️ **Watch out:** only `h[0]` is guaranteed to be the smallest, not the order of the rest.

---

## 8. Common mistakes
### Mistake 1: Treating the heap list as sorted
Pop repeatedly or use `sorted`.

---

## 10. Related concepts
- bisect
- queue
- sorted()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
