---
title: "List Slicing"
type: python-concept
level: 2
topic: 9
tags: [list-slicing]
---

## 1. What is it?

**List slicing extracts a part of a list with `[start:stop:step]`. It returns a new list.**

```python
x = [10, 20, 30, 40, 50]
print(x[1:4])
print(x[:2])
print(x[::2])
```

Output:

```text
[20, 30, 40]
[10, 20]
[10, 30, 50]
```

---

## 2. Why does it exist?

Taking a part of a list (first items, last items, every other item) is very common.

---

## 3. When should I use it?

Use slicing for sub-lists, copies, reversing, and replacing or deleting ranges.

---

## 4. How does it work?

- `start` is included; `stop` is **not**.
- Missing `start` = beginning; missing `stop` = end.
- `step` can be negative.

```python
x = [0, 1, 2, 3, 4, 5]
print(x[2:])        # [2, 3, 4, 5]
print(x[-2:])       # [4, 5]
print(x[:-1])       # [0, 1, 2, 3, 4]
print(x[::-1])      # [5, 4, 3, 2, 1, 0]
print(x[1:5:2])     # [1, 3]
print(x[10:])       # []   (no error)
```

### A slice is a (shallow) copy

```python
y = x[:]
y.append(99)
print(x == y)         # False
```

### Assign to a slice

```python
x[1:3] = ["a", "b", "c"]     # replaces 2 items with 3
print(x)                     # [0, 'a', 'b', 'c', 3, 4, 5]
del x[::2]                   # delete every other item
```

---

## 5. Syntax and rules

```text
x[start:stop]
x[start:stop:step]
x[:]    x[::-1]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: First and last three

```python
nums = list(range(10))
print(nums[:3], nums[-3:])
```

### Example 2: Pages

```python
items = list(range(1, 11))
page, size = 2, 3
print(items[(page - 1) * size : page * size])
```

Output:

```text
[4, 5, 6]
```

### Example 3: Rotate

```python
x = [1, 2, 3, 4]
print(x[1:] + x[:1])
```

### Example 4: Practice

Split a list into two halves.

---

## 8. Common mistakes

### Mistake 1: Expecting `stop` to be included.

### Mistake 2: Step `0`

`ValueError`.

### Mistake 3: Thinking slices share items deeply

They copy references only.

---

## 9. Edge cases

### 1. Out-of-range bounds are clipped.

### 2. Extended slice assignment needs equal lengths.

### 3. Slicing creates a new list each time.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| String Slicing | Same syntax |
| Shallow Copy | `x[:]` |
| slice() | Slice objects |
| Updating List Elements | Slice assignment |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can slice with start, stop and step.
- [ ] I can replace and delete ranges.
