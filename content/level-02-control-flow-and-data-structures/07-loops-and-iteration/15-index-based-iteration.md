---
title: "Index-Based Iteration"
type: python-concept
level: 2
topic: 7
tags: [index-based-iteration]
---

## 1. What is it?

**Index-based iteration loops over positions (0, 1, 2, ...) and uses them to reach items.**

```python
colours = ["red", "green", "blue"]
for i in range(len(colours)):
    print(i, colours[i])
```

Output:

```text
0 red
1 green
2 blue
```

---

## 2. Why does it exist?

Sometimes you need the position, to change an item, compare neighbours or work with two lists together.

---

## 3. When should I use it?

Use it to modify items in place, compare an item with the next one, or use the index in calculations. Prefer `enumerate()` when you only need the index for reading.

---

## 4. How does it work?

### Modify in place

```python
nums = [1, 2, 3]
for i in range(len(nums)):
    nums[i] = nums[i] * 2
print(nums)
```

Output:

```text
[2, 4, 6]
```

### Compare neighbours

```python
data = [3, 5, 4, 8]
for i in range(len(data) - 1):
    if data[i] < data[i + 1]:
        print(data[i], "<", data[i + 1])
```

### Two lists

```python
names = ["A", "B"]
marks = [90, 80]
for i in range(len(names)):
    print(names[i], marks[i])
```

Better: `for n, m in zip(names, marks):`.

### Cleaner reading

```python
for i, colour in enumerate(colours):
    print(i, colour)
```

---

## 5. Syntax and rules

```text
for i in range(len(seq)):
    seq[i]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Running total

```python
nums = [1, 2, 3, 4]
for i in range(1, len(nums)):
    nums[i] += nums[i - 1]
print(nums)
```

Output:

```text
[1, 3, 6, 10]
```

### Example 2: Reverse in place

```python
a = [1, 2, 3, 4]
for i in range(len(a) // 2):
    a[i], a[-1 - i] = a[-1 - i], a[i]
print(a)
```

### Example 3: Even positions

```python
for i in range(0, len("abcdef"), 2):
    print("abcdef"[i], end="")
```

### Example 4: Practice

Find the largest difference between neighbouring items in a list.

---

## 8. Common mistakes

### Mistake 1: Off-by-one in `range(len(x) - 1)`

Check the boundaries.

### Mistake 2: Using it when `enumerate` or `zip` is clearer.

### Mistake 3: Index errors

`i + 1` can go past the end.

---

## 9. Edge cases

### 1. Negative indices work in expressions, not in `range`.

### 2. Strings and tuples can be read, not changed.

### 3. Empty sequence

`range(0)` runs nothing.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| range() | Makes the indices |
| enumerate() | Cleaner index and value |
| zip() | Parallel lists |
| List Indexing | Reading by position |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can loop with indices.
- [ ] I know when `enumerate` is better.
