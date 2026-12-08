---
title: "Iterating Lists"
type: python-concept
level: 2
topic: 7
tags: [iterating-lists]
---

## 1. What is it?

**Iterating a list means visiting each item in order.**

```python
scores = [70, 85, 90]
for s in scores:
    print(s)
```

Output:

```text
70
85
90
```

---

## 2. Why does it exist?

Lists hold groups of values. Looping lets you process all of them with the same code.

---

## 3. When should I use it?

Use it to sum, search, transform, validate, print or update list data.

---

## 4. How does it work?

### Read items

```python
names = ["Asha", "Ravi"]
for name in names:
    print(name.upper())
```

### Change items (use index)

```python
nums = [1, 2, 3]
for i in range(len(nums)):
    nums[i] *= 10
print(nums)
```

Output:

```text
[10, 20, 30]
```

The loop variable alone does not change the list:

```python
for n in nums:
    n = n + 1          # changes only the variable
```

### Build a new list

```python
squares = []
for n in [1, 2, 3]:
    squares.append(n * n)
```

Shorter: `[n * n for n in nums]`.

### Do not add/remove while looping

```python
for n in nums[:]:       # loop over a copy
    if n > 10:
        nums.remove(n)
```

---

## 5. Syntax and rules

```text
for item in my_list:
    statements
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Total and average

```python
marks = [72, 85, 90]
total = 0
for m in marks:
    total += m
print(total, total / len(marks))
```

### Example 2: Find largest

```python
nums = [4, 9, 2]
biggest = nums[0]
for n in nums:
    if n > biggest:
        biggest = n
print(biggest)
```

### Example 3: Nested lists

```python
for row in 1, 2], [3, 4:
    for v in row:
        print(v, end=" ")
```

### Example 4: Practice

Remove all negative numbers from a list safely.

---

## 8. Common mistakes

### Mistake 1: Modifying the list while looping

Can skip items.

### Mistake 2: Rebinding the loop variable and expecting a list change

It does not update the list.

### Mistake 3: Using `range(len(x))` unnecessarily

Loop directly.

---

## 9. Edge cases

### 1. The list can be changed by appending in the loop

It may loop forever.

### 2. Empty list

No pass.

### 3. Nested lists

Use nested loops.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| for Loop | Loop basics |
| Index-Based Iteration | When you need positions |
| enumerate() | Index and value |
| List Comprehensions | Compact form |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can loop and update lists safely.
- [ ] I can build new lists in loops.
