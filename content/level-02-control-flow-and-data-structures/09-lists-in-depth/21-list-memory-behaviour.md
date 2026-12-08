---
title: "List Memory Behaviour"
type: python-concept
level: 2
topic: 9
tags: [list-memory-behaviour]
---

## 1. What is it?

**List memory behaviour describes how Python stores lists: as an array of references, with extra room reserved so appending is fast.**

```python
import sys
x = []
for i in range(5):
    x.append(i)
    print(len(x), sys.getsizeof(x))
```

The size grows in jumps, not for every item.

---

## 2. Why does it exist?

Understanding memory helps you predict speed, avoid copies and choose the right data structure.

---

## 3. When should I use it?

Think about it for big lists, performance tuning, and when deciding between `list`, `deque`, `array` and tuples.

---

## 4. How does it work?

### A list stores references

```text
list object ──► [ ref ][ ref ][ ref ] ...  (array of pointers)
                   │      │      │
                   ▼      ▼      ▼
                  obj    obj    obj
```

So a list of 1 million ints holds 1 million pointers plus the int objects themselves.

### Over-allocation

When the list is full, Python allocates a bigger array (about 12% extra plus a little) and copies the pointers. This makes `append` **amortised O(1)**.

### Speed summary

| Operation | Cost |
|---|---|
| `x[i]`, `x[i] = v` | O(1) |
| `append`, `pop()` (end) | O(1) amortised |
| `insert(0, v)`, `pop(0)` | O(n) |
| `v in x`, `x.index(v)` | O(n) |
| `x.sort()` | O(n log n) |
| `x[a:b]` | O(k) copy |
| `x + y` | O(n + m) |

### Tools

```python
import sys
print(sys.getsizeof([]))            # base size
print(sys.getsizeof([1, 2, 3]))     # bigger
```

`getsizeof` does **not** include the items themselves.

---

## 5. Syntax and rules

```text
sys.getsizeof(obj)
id(obj)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Growth steps

```python
import sys
x, last = [], 0
for i in range(20):
    x.append(i)
    size = sys.getsizeof(x)
    if size != last:
        print(len(x), size)
        last = size
```

### Example 2: Shared items

```python
a = ["x"]
b = a * 3
print(b[0] is b[1])
```

### Example 3: Front removal is slow

```python
from collections import deque
q = deque([1, 2, 3])
q.popleft()
```

### Example 4: Practice

Measure the time of `insert(0, ...)` versus `append` for 100,000 items using `time.perf_counter()`.

---

## 8. Common mistakes

### Mistake 1: Using `insert(0, x)` in big loops

O(n) each time.

### Mistake 2: Using lists for membership tests on big data

Use a set.

### Mistake 3: Assuming `getsizeof` includes the items.

---

## 9. Edge cases

### 1. Lists never shrink immediately after `pop`.

### 2. Tuples are smaller and slightly faster than lists.

### 3. `array` module stores numbers compactly.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| deque | Fast at both ends |
| Set | Fast membership |
| array / NumPy | Compact numeric arrays |
| Set Operation Complexity | Compare costs |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know the cost of common list operations.
- [ ] I can choose a better structure when needed.
