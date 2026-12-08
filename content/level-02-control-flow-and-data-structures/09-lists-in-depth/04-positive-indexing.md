---
title: "Positive Indexing"
type: python-concept
level: 2
topic: 9
tags: [positive-indexing]
---

## 1. What is it?

**Positive indexing counts items from the start of the list: the first item is `0`.**

```python
nums = [10, 20, 30, 40]
print(nums[0], nums[1], nums[3])
```

Output:

```text
10 20 40
```

---

## 2. Why does it exist?

Reading from the start is natural for left-to-right processing and fixed-position data.

---

## 3. When should I use it?

Use positive indexes when you know the position from the start: first item, third item, a fixed field.

---

## 4. How does it work?

For length `n`, valid positive indexes are `0` to `n - 1`.

```python
row = ["Asha", 21, "Delhi"]
name, age, city = row[0], row[1], row[2]
print(name, age, city)
```

### Looping with indexes

```python
for i in range(len(row)):
    print(i, row[i])
```

### Slices use the same numbers

```python
print(row[0:2])        # ['Asha', 21]
```

---

## 5. Syntax and rules

```text
my_list[0]        first
my_list[n - 1]    last
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: First item

```python
queue = ["a", "b", "c"]
print(queue[0])
```

### Example 2: Every other item

```python
nums = [1, 2, 3, 4, 5]
for i in range(0, len(nums), 2):
    print(nums[i], end=" ")
```

Output:

```text
1 3 5 
```

### Example 3: Compare neighbours

```python
data = [3, 5, 4]
for i in range(len(data) - 1):
    print(data[i] < data[i + 1])
```

### Example 4: Practice

Print the items at positions 0, 2 and 4.

---

## 8. Common mistakes

### Mistake 1: Using `len(x)` as an index.

### Mistake 2: Counting from 1.

### Mistake 3: Reading an empty list.

---

## 9. Edge cases

### 1. Booleans work as indexes (`x[True]`) but avoid them.

### 2. Floats fail

`x[1.0]` raises `TypeError`.

### 3. `IndexError` message shows 'list index out of range'.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| List Indexing | Overview |
| Negative Indexing | From the end |
| len() | Count items |
| Index-Based Iteration | Loops with positions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can compute valid indexes.
- [ ] I can loop by position.
