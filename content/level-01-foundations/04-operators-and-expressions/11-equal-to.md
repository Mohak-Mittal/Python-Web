---
title: "Equal To (==)"
type: python-operator
level: 1
topic: 4
tags: [equal-to]
---

## 1. What is it?

**`==` checks whether two values are equal. It returns `True` or `False`.**

```python
print(5 == 5)          # True
print("a" == "b")      # False
print([1, 2] == [1, 2])  # True
```

---

## 2. Why does it exist?

Programs need to know if two things match: a password, a choice, a result.

---

## 3. When should I use it?

Use `==` to compare values in conditions. Do not use it to check for `None` (use `is None`).

---

## 4. How does it work?

### Examples

```python
print(3 == 3.0)             # True
print("5" == 5)             # False (text vs number)
print((1, 2) == (1, 2))     # True
print({"a": 1} == {"a": 1}) # True
print([1, 2] == [2, 1])     # False (order matters)
print({1, 2} == {2, 1})     # True (sets ignore order)
```

### `True` and `1`

```python
print(True == 1)       # True
print(False == 0)      # True
```

### Custom classes

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

print(Point(1, 2) == Point(1, 2))
```

Without `__eq__`, objects are equal only if they are the same object.

---

## 5. Syntax and rules

```text
a == b
```

Uses `a.__eq__(b)`.

---

## 6. Parameters and return values

Returns `bool`.

---

## 7. My practical examples

### Example 1: Password check

```python
password = "python123"
entered = "python123"
print(entered == password)
```

### Example 2: Case-insensitive match

```python
print("Yes".lower() == "yes")
```

### Example 3: Float safety

```python
import math
print(0.1 + 0.2 == 0.3)
print(math.isclose(0.1 + 0.2, 0.3))
```

### Example 4: Practice

Write a function that checks if two lists contain the same items regardless of order.

---

## 8. Common mistakes

### Mistake 1: `=` instead of `==`

`if x = 5:` is a syntax error.

### Mistake 2: Comparing text with numbers

`"10" == 10` is `False`.

### Mistake 3: Using `==` for None

Write `x is None`.

---

## 9. Edge cases

### 1. `nan != nan`

A nan is never equal to anything.

### 2. Equal objects can have different identity

`[1] == [1]` is `True` but they are different objects.

### 3. Defining `__eq__` removes default hashing

Define `__hash__` too if needed.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| != Not Equal | Opposite |
| is | Identity check |
| __eq__ | Special method |
| math.isclose | Float comparison |
| Comparison Operators | The group |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `==` on all common types.
- [ ] I can write `__eq__`.
- [ ] I never use `== None`.
