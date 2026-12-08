---
title: "not"
type: python-operator
level: 1
topic: 4
tags: [not]
---

## 1. What is it?

**`not` reverses a truth value: true becomes false, and false becomes true.**

```python
print(not True)      # False
print(not False)     # True
print(not 0)         # True
print(not "hello")   # False
```

---

## 2. Why does it exist?

Sometimes it is easier to test for the opposite: "if the list is **not** empty."

---

## 3. When should I use it?

Use `not` to negate a condition, check emptiness (`if not items`), and read clearly in conditions like `if not found`.

---

## 4. How does it work?

### Behaviour

`not x` always returns a real `True` or `False`.

```python
print(not [])        # True
print(not [0])       # False
print(not None)      # True
```

### Common patterns

```python
name = ""
if not name:
    print("Please enter a name")

if not (age >= 18):    # same as age < 18
    pass
```

### Combine with `in`

```python
colors = ["red", "green"]
if "blue" not in colors:     # preferred over: not "blue" in colors
    print("No blue")
```

### Precedence

`not` is lower than comparisons but higher than `and`/`or`.

```python
print(not 3 == 4)       # not (3 == 4) -> True
```

### De Morgan's laws

```python
a, b = True, False
print(not (a and b) == (not a or not b))     # True
print(not (a or b) == (not a and not b))     # True
```

---

## 5. Syntax and rules

```text
not a
```

---

## 6. Parameters and return values

Always returns a `bool`.

---

## 7. My practical examples

### Example 1: Empty check

```python
cart = []
if not cart:
    print("Your cart is empty")
```

### Example 2: Flip a flag

```python
light_on = False
light_on = not light_on
print(light_on)
```

### Example 3: Invalid input

```python
text = "12a"
if not text.isdigit():
    print("Digits only, please")
```

### Example 4: Practice

Write a toggle that flips a variable between `True` and `False` five times, printing each state.

---

## 8. Common mistakes

### Mistake 1: Using `!`

Python uses `not`.

### Mistake 2: Writing `not x == y` and being unsure

It means `not (x == y)`. Prefer `x != y`.

### Mistake 3: Double negatives

`not not x` is hard to read; use `bool(x)`.

---

## 9. Edge cases

### 1. `not` of a custom object

Uses `__bool__` or `__len__`.

### 2. `not in` and `is not` are single operators

Not a combination of `not` and another operator.

### 3. `~` is not logical not

It is bitwise inversion.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| and / or | Other logical operators |
| not in / is not | Special forms |
| Falsy Values | What `not` turns to True |
| De Morgan's laws | Rewriting negations |
| Bitwise NOT (~) | Different operator |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `not` in conditions.
- [ ] I can apply De Morgan's laws.
- [ ] I use `not in` and `is not` correctly.
