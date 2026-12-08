---
title: "List Indexing"
type: python-concept
level: 2
topic: 9
tags: [list-indexing]
---

## 1. What is it?

**List indexing reads one item by its position using square brackets.**

```python
colours = ["red", "green", "blue"]
print(colours[0])
print(colours[2])
```

Output:

```text
red
blue
```

---

## 2. Why does it exist?

Items are found by position. Indexing is the direct way to read or change one item.

---

## 3. When should I use it?

Use it to read a known position. For ranges use slicing; to read everything use a loop.

---

## 4. How does it work?

```text
 "red" "green" "blue"
   0      1      2        positive
  -3     -2     -1        negative
```

```python
x = [10, 20, 30]
print(x[0], x[-1])         # 10 30
x[1] = 99                  # change an item
print(x)                   # [10, 99, 30]
# x[5]                     # IndexError: list index out of range
```

### Nested lists

```python
grid = 1, 2], [3, 4
print(grid[1][0])          # 3
```

### Safe access

```python
i = 5
value = x[i] if i < len(x) else None
```

---

## 5. Syntax and rules

```text
my_list[index]
my_list[index] = new_value
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: First and last

```python
nums = [4, 8, 15, 16]
print(nums[0], nums[-1])
```

### Example 2: Update

```python
nums[1] += 2
print(nums)
```

### Example 3: Middle

```python
print(nums[len(nums) // 2])
```

### Example 4: Practice

Swap the first and last items of a list.

---

## 8. Common mistakes

### Mistake 1: Using `len(x)` as an index

`IndexError`.

### Mistake 2: Counting from 1.

### Mistake 3: Indexing an empty list.

---

## 9. Edge cases

### 1. Index must be an integer (not a float).

### 2. Negative indexes count from the end.

### 3. Slices never raise out-of-range errors.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Positive Indexing | From the start |
| Negative Indexing | From the end |
| List Slicing | Ranges |
| Updating List Elements | Assignment |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and change items by index.
- [ ] I use negative indexes.
