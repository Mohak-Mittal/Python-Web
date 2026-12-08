---
title: "Less Than (<)"
type: python-operator
level: 1
topic: 4
tags: [less-than]
---

## 1. What is it?

**`<` (less than) checks whether the left value is smaller than the right value.**

```python
print(2 < 5)     # True
print(5 < 2)     # False
print(4 < 4)     # False
```

---

## 2. Why does it exist?

It is the mirror of `>`. Use whichever reads more naturally.

---

## 3. When should I use it?

Use it for limits ("less than 100"), loops (`while i < n`), sorting and checking ranges.

---

## 4. How does it work?

### Examples

```python
print(-3 < 0)               # True
print("apple" < "banana")   # True
print([1, 2] < [1, 3])      # True
print((1, 2) < (1, 2, 0))   # True (shorter is smaller)
```

### In loops

```python
i = 0
while i < 3:
    print(i)
    i += 1
```

### Sorting uses `<`

`sorted()` and `list.sort()` rely on `__lt__`. If your class defines `__lt__`, it can be sorted.

```python
class Item:
    def __init__(self, price):
        self.price = price

    def __lt__(self, other):
        return self.price < other.price

items = [Item(30), Item(10), Item(20)]
print([i.price for i in sorted(items)])
```

Output:

```text
[10, 20, 30]
```

### Subsets

```python
print({1, 2} < {1, 2, 3})     # True (proper subset)
```

---

## 5. Syntax and rules

```text
a < b
```

Uses `a.__lt__(b)`.

---

## 6. Parameters and return values

Returns `bool`.

---

## 7. My practical examples

### Example 1: Loop limit

```python
n = 5
total = 0
i = 1
while i < n:
    total += i
    i += 1
print(total)
```

### Example 2: Age check

```python
age = 15
print("Minor" if age < 18 else "Adult")
```

### Example 3: Smallest of a list

```python
nums = [8, 3, 9, 1]
smallest = nums[0]
for n in nums:
    if n < smallest:
        smallest = n
print(smallest)
```

### Example 4: Practice

Check if a password is shorter than 8 characters.

---

## 8. Common mistakes

### Mistake 1: Off-by-one errors

`i < n` stops before `n`; `i <= n` includes it.

### Mistake 2: Mixing types

`"5" < 6` raises `TypeError`.

### Mistake 3: Mixing up with `<<`

`<<` is a bit shift.

---

## 9. Edge cases

### 1. `nan < x` is False

Always.

### 2. Proper subset

For sets, `<` means strict subset.

### 3. Python needs only `__lt__` to sort

`sorted()` uses `<`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| > Greater Than | Opposite |
| <= Less or Equal | Includes equality |
| sorted() | Uses `<` |
| __lt__ | Special method |
| Chained Comparisons | `a < b < c` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `<` correctly in loops and sorts.
- [ ] I avoid off-by-one mistakes.
- [ ] I can define `__lt__`.
