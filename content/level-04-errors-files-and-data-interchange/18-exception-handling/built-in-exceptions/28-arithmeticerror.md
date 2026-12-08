---
title: "ArithmeticError"
type: python-concept
level: 4
topic: 18
tags: [arithmeticerror]
---

## 1. What is it?

**`ArithmeticError` is raised when a numeric calculation fails. It is the base class of `ZeroDivisionError`, `OverflowError` and `FloatingPointError`.**

```python
try:
    1 / 0
except ArithmeticError as e:
    print(type(e).__name__, e)
```

Output:

```text
ZeroDivisionError division by zero
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `ArithmeticError` covers this case.

---

## 3. When should I use it?

You will meet it when dividing by zero.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`ArithmeticError` inherits from `Exception`.

```python
print(ArithmeticError.__mro__)
```

### Common causes

- Dividing by zero.
- Results too large for a type.
- Failed floating-point operations.

### How to handle it

Catch `ArithmeticError` to handle the whole family, or a specific subclass when responses differ.

---

## 5. Syntax and rules

```text
class ArithmeticError(Exception)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    1 / 0
except ArithmeticError as e:
    print(type(e).__name__, e)
```

### Example 2: Catch it

```python
try:
    try:
        1 / 0
    except ArithmeticError as e:
        print(type(e).__name__, e)
except ArithmeticError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(ArithmeticError, Exception))
```

### Example 4: Practice

Write a function that raises `ArithmeticError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Catching it when a specific subclass is better.

### Mistake 2: Forgetting `int` ops never overflow in Python.

### Mistake 3: Not checking the divisor first.

---

## 9. Edge cases

### 1. It is the parent of three built-in exceptions.

### 2. `decimal` raises `decimal.InvalidOperation`, not `ArithmeticError` (it is a subclass of `ArithmeticError` in fact).

### 3. `math` functions raise `ValueError` for domain errors.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| ZeroDivisionError | Subclass |
| OverflowError | Subclass |
| FloatingPointError | Subclass |
| Exception Hierarchy | Families |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `ArithmeticError`.
- [ ] I know what usually causes it.
