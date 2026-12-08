---
title: "Floor Division Operator (//)"
type: python-operator
level: 1
topic: 4
tags: [floor-division-operator]
---

## 1. What is it?

**The `//` operator is floor division. It divides and rounds the result down to the nearest whole number.**

```python
print(7 // 2)      # 3
print(-7 // 2)     # -4   (down, not toward zero)
```

---

## 2. Why does it exist?

Often you need "how many full times does this fit?": full hours in minutes, items per page, rows of a table.

---

## 3. When should I use it?

Use it to:

- Split minutes into hours and minutes.
- Calculate page counts.
- Pick the middle index.
- Get digits of a number.

---

## 4. How does it work?

### Behaviour

```python
print(10 // 3)       # 3
print(10 // -3)      # -4
print(10.5 // 3)     # 3.0   (float stays float)
```

"Floor" means the largest whole number that is **not greater** than the exact result. That is why negatives go "down."

### The pair `//` and `%`

For all integers: `a == (a // b) * b + (a % b)`.

```python
a, b = 17, 5
print(a // b, a % b)
print(divmod(a, b))
```

Output:

```text
3 2
(3, 2)
```

### Examples in daily use

```python
minutes = 200
print(minutes // 60)       # 3 hours

items, per_page = 47, 10
pages = (items + per_page - 1) // per_page
print(pages)               # 5
```

---

## 5. Syntax and rules

```text
a // b
```

---

## 6. Parameters and return values

Returns `int` for int operands, `float` if any operand is a float. Dividing by zero raises `ZeroDivisionError`.

---

## 7. My practical examples

### Example 1: Time split

```python
seconds = 3725
h = seconds // 3600
m = (seconds % 3600) // 60
s = seconds % 60
print(h, m, s)
```

Output:

```text
1 2 5
```

### Example 2: Digits

```python
n = 1234
print(n // 10)       # 123
print(n % 10)        # 4
```

### Example 3: Middle of a list

```python
items = [1, 2, 3, 4, 5]
print(items[len(items) // 2])
```

### Example 4: Practice

Count how many full dozens are in 100 eggs and how many are left over.

---

## 8. Common mistakes

### Mistake 1: Expecting it to round toward zero

`-7 // 2` is `-4`, not `-3`. Use `int(-7 / 2)` for truncation.

### Mistake 2: Using `/` for page counts

You would get fractions.

### Mistake 3: Forgetting floats stay floats

`7.0 // 2` is `3.0`.

---

## 9. Edge cases

### 1. Floor of negative floats

`-0.5 // 1` is `-1.0`.

### 2. Large numbers

Works exactly with huge ints.

### 3. `math.floor(a / b)` can differ for huge ints

Because of float rounding.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| / True Division | Gives float |
| % Modulus | Remainder |
| divmod() | Both at once |
| math.floor() | Floor of a float |
| __floordiv__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `//` for counts and splits.
- [ ] I know negative behaviour.
- [ ] I can use `divmod`.
