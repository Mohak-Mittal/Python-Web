---
title: "Set Operation Complexity"
type: python-concept
level: 2
topic: 12
tags: [set-operation-complexity]
---

## 1. What is it?

**Set operation complexity describes how the running time of set operations grows with the size of the data.**

| Operation | Average time |
|---|---|
| `x in s` | O(1) |
| `s.add(x)`, `s.remove(x)`, `s.discard(x)` | O(1) |
| `a \| b` | O(len(a) + len(b)) |
| `a & b` | O(min(len(a), len(b))) |
| `a - b` | O(len(a)) |
| `a ^ b` | O(len(a) + len(b)) |
| `a <= b` | O(len(a)) |
| `len(s)`, iteration | O(1), O(n) |

---

## 2. Why does it exist?

Sets use hashing, so lookups stay fast even for huge collections. Knowing this helps you choose between lists and sets.

---

## 3. When should I use it?

Think about it for membership tests in loops, de-duplication and comparing big collections.

---

## 4. How does it work?

### Membership: list vs set

```python
import time
items = list(range(100_000))
s = set(items)

t = time.perf_counter()
for _ in range(1000):
    99_999 in items          # scans the list
print("list:", round(time.perf_counter() - t, 3))

t = time.perf_counter()
for _ in range(1000):
    99_999 in s              # hash lookup
print("set :", round(time.perf_counter() - t, 3))
```

The set is thousands of times faster here.

### Worst case

Many hash collisions can make operations O(n), but this is very rare with good hashes.

### Memory

Sets use more memory than lists because of the hash table.

### Rule of thumb

Convert a list to a set once if you will check membership many times.

---

## 5. Syntax and rules

```text
x in my_set
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Fast filter

```python
allowed = {"a", "b", "c"}
data = ["a", "x", "b", "y"]
print([d for d in data if d in allowed])
```

### Example 2: Unique count

```python
print(len(set([1, 2, 2, 3])))
```

### Example 3: Practice

Time `x in list` and `x in set` for 1,000,000 items and compare.

---

## 8. Common mistakes

### Mistake 1: Using lists for repeated membership tests.

### Mistake 2: Rebuilding the set inside a loop.

### Mistake 3: Assuming O(1) in all worst cases.

---

## 9. Edge cases

### 1. Average vs worst case.

### 2. Sets need hashable items.

### 3. Small collections: lists may be as fast.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Memory Behaviour | List costs |
| Hashable Dictionary Keys | Why hashing |
| Set Operations | What is measured |
| Dictionary lookups | Also O(1) |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can choose sets for fast membership.
- [ ] I know the cost of main operations.
