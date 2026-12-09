---
title: "bisect"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`bisect` finds where to insert an item into a sorted list using binary search.**

```python
import bisect
xs = [10, 20, 30, 40]
print(bisect.bisect_left(xs, 25), bisect.bisect_right(xs, 30))
bisect.insort(xs, 25)
print(xs)
def grade(score, cuts=[60, 70, 80, 90], names="FDCBA"):
    return names[bisect.bisect(cuts, score)]
print([grade(s) for s in (55, 65, 85, 95)])
```

```text
2 3
[10, 20, 25, 30, 40]
['F', 'D', 'B', 'A']
```

---

## 2. Why does it exist?
Searching takes O(log n) instead of O(n). It also turns number ranges into categories, like grades.

---

## 4. How does it work?
`bisect_left` places before equal items, `bisect_right` after. `insort` keeps the list sorted (but insertion itself is O(n)). Since 3.10 you can pass `key=`.
> 💡 **Tip:** the input list must already be sorted.

---

## 8. Common mistakes
### Mistake 1: Using it on an unsorted list
Results are meaningless.

---

## 10. Related concepts
- heapq
- sorted()
- list()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
