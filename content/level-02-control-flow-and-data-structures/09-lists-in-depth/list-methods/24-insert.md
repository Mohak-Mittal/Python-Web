---
title: "insert()"
type: python-method
level: 2
topic: 9
tags: [insert]
---

## 1. What is it?

**`insert()` adds an item at a chosen position, shifting later items to the right.**

```python
x = [1, 3]
x.insert(1, 2)
print(x)
```

Output:

```text
[1, 2, 3]
```

---

## 2. Why does it exist?

Sometimes items must go at a specific place, such as the front or the middle.

---

## 3. When should I use it?

Use it for occasional insertions. For many front insertions use `collections.deque`.

---

## 4. How does it work?

```python
x = ["b", "c"]
x.insert(0, "a")        # front
x.insert(len(x), "d")   # same as append
x.insert(100, "e")      # too big -> goes to the end
x.insert(-1, "z")       # before the last item
print(x)                # ['a', 'b', 'c', 'd', 'z', 'e']
```

Cost: O(n), because later items must move.

---

## 5. Syntax and rules

```text
list.insert(index, item)
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `index` | Position to insert before |
| `item` | Object to insert |

Returns `None`.

---

## 7. My practical examples

### Example 1: Sorted insert

```python
x = [1, 3, 5]
for i, v in enumerate(x):
    if v > 4:
        x.insert(i, 4)
        break
print(x)
```

### Example 2: Prepend

```python
queue = [2, 3]
queue.insert(0, 1)
```

### Example 3: Using bisect

```python
import bisect
y = [1, 3, 5]
bisect.insort(y, 4)
print(y)
```

### Example 4: Practice

Insert a title at the start of a list of names.

---

## 8. Common mistakes

### Mistake 1: Using it in big loops

Slow.

### Mistake 2: Swapping arguments

It is `(index, item)`.

### Mistake 3: Expecting an error for a large index

It appends.

---

## 9. Edge cases

### 1. Negative index inserts before that position.

### 2. `insert(0, x)` is O(n).

### 3. Returns `None`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| append() | End |
| deque.appendleft | Fast front insert |
| bisect.insort | Keeps sorted order |
| Slice assignment | `x[i:i] = [...]` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can insert at any position.
- [ ] I know the cost.
