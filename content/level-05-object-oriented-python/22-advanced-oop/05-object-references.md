---
title: "Object References"
type: python-concept
level: 5
topic: 22
tags: [object-references]
---

## 1. What is it?

**A reference is how a name (or a container slot) points to an object. Python variables are references; they do not hold the data themselves.**

```python
a = [1, 2, 3]
b = a                # b now points to the same list
b.append(4)
print(a, a is b)
```

```text
[1, 2, 3, 4] True
```

---

## 2. Why does it exist?

Passing references is fast (no copying) and allows many parts of a program to share one object. The cost is that a change in one place may be seen elsewhere.

---

## 3. When should I use it?

Understand references whenever you pass mutable objects to functions, store objects in containers, copy data, or see data change unexpectedly.

---

## 4. How does it work?

### Rebinding vs mutating

```python
def mutate(lst): lst.append(99)
def rebind(lst):
    lst = [0]
    return lst

nums = [1]
mutate(nums); rebind(nums)
print(nums)
```

```text
[1, 99]
```

### References inside containers

```python
row = [0, 0]
grid = [row, row]          # same row twice
grid[0][0] = 9
print(grid)
good = [[0, 0] for _ in range(2)]
good[0][0] = 9
print(good)
```

```text
9, 0], [9, 0
9, 0], [0, 0
```

### Shallow vs deep copy

```python
import copy
data = {"items": [1, 2]}
shallow = copy.copy(data)
deep = copy.deepcopy(data)
data["items"].append(3)
print(shallow["items"], deep["items"])
```

```text
[1, 2, 3] [1, 2]
```

### Counting references

```python
import sys
x = []
print(sys.getrefcount(x) - 1)
y = x
print(sys.getrefcount(x) - 1)
```

```text
1
2
```

---

## 5. Syntax and rules

```python
b = a                   # new reference
b = a.copy()            # shallow copy (many containers)
import copy
copy.copy(a); copy.deepcopy(a)
del b                   # drop a reference
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Function argument sharing

```python
def rename(user):
    user["name"] = "Changed"
u = {"name": "Original"}
rename(u)
print(u)
```

```text
{'name': 'Changed'}
```

### Example 2: The repeated-list trap

```python
board = [[None] * 2] * 2
board[0][0] = "X"
print(board)
```

```text
'X', None], ['X', None
```

### Example 3: Mutable default argument

```python
def add(x, bucket=[]):
    bucket.append(x)
    return bucket
print(add(1), add(2))
```

```text
[1, 2] [1, 2]
```

### Example 4: Practice

Write a function `safe_add(x, bucket=None)` that fixes the mutable default problem.

---

## 8. Common mistakes

### Mistake 1: Using `*` to copy lists of lists.

`[[0]*2]*2` repeats the **same** inner list. Use a comprehension to create separate rows.

### Mistake 2: Mutable default parameters.

The default list is created once when the function is defined and reused by every call. Use `None` and create a new list inside.

### Mistake 3: Assuming slicing deep-copies.

`a[:]` copies only the outer list. Inner lists are still shared.

### Mistake 4: Expecting `+=` to behave the same on all types.

For lists, `a += b` mutates in place (all aliases see it); for tuples and strings it creates a new object.

---

## 9. Edge cases

### 1. `list.copy()` is shallow.

Nested objects are shared. Use `copy.deepcopy` when the structure is nested.

### 2. Cycles are allowed.

A list can contain itself. Python's `repr` shows `[...]`, and deepcopy handles it.

### 3. Function arguments are references passed by value.

Python passes the reference. The function can mutate the object but cannot rebind the caller's name.

### 4. References keep objects alive.

A forgotten reference in a list or cache can stop memory from being freed.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Object Identity | Same object? |
| Python Object Model | Names and objects |
| copy module | Copying |
| Object Destruction | When references end |
| Mutable Defaults | A classic trap |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can predict aliasing results.
- [ ] I can copy nested structures correctly.
