---
title: "Less Than or Equal To (<=)"
type: python-operator
level: 1
topic: 4
tags: [less-than-or-equal-to]
---

## 1. What is it?

**`<=` (less than or equal to) checks whether the left value is smaller than or the same as the right value.**

```python
print(5 <= 5)     # True
print(4 <= 5)     # True
print(6 <= 5)     # False
```

---

## 2. Why does it exist?

Many limits include the boundary value: "up to 100," "at most 5 attempts."

---

## 3. When should I use it?

Use it for upper limits that are allowed, inclusive ranges, and loops that must include the last value.

---

## 4. How does it work?

### Examples

```python
print(10 <= 10)                  # True
print("apple" <= "apple")        # True
print({1, 2} <= {1, 2, 3})       # True (subset or equal)
```

### Inclusive loop

```python
i = 1
while i <= 3:
    print(i)
    i += 1
```

Output:

```text
1
2
3
```

### Range check

```python
score = 100
print(0 <= score <= 100)       # True
```

### Be careful: `=<` is wrong

Always write `<=` (less-than sign first).

---

## 5. Syntax and rules

```text
a <= b
```

Uses `a.__le__(b)`.

---

## 6. Parameters and return values

Returns `bool`.

---

## 7. My practical examples

### Example 1: Attempts

```python
attempts = 3
max_attempts = 3
print(attempts <= max_attempts)
```

### Example 2: Sum 1 to n

```python
n = 5
total = 0
i = 1
while i <= n:
    total += i
    i += 1
print(total)
```

Output:

```text
15
```

### Example 3: Valid percentage

```python
value = 87
print(0 <= value <= 100)
```

### Example 4: Practice

Check if a baggage weight is at most 15 kg and print the result.

---

## 8. Common mistakes

### Mistake 1: Writing `=<`

Syntax error.

### Mistake 2: Off-by-one in loops

Use `<=` only when the last value must be included.

### Mistake 3: Mixing incompatible types

`3 <= "3"` raises `TypeError`.

---

## 9. Edge cases

### 1. `nan <= nan` is False

Always.

### 2. Subset meaning

For sets, `<=` is "subset or equal".

### 3. Float limits

Tiny rounding can flip results near the boundary.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| < Less Than | Without equality |
| >= Greater or Equal | Opposite direction |
| Chained Comparisons | `0 <= x <= 100` |
| issubset() | Method form for sets |
| __le__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can pick `<` or `<=` correctly.
- [ ] I can write inclusive ranges.
- [ ] I know the set meaning.
