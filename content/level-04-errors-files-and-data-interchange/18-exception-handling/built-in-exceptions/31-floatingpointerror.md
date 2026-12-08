---
title: "FloatingPointError"
type: python-concept
level: 4
topic: 18
tags: [floatingpointerror]
---

## 1. What is it?

**`FloatingPointError` is raised when a floating-point operation fails and floating-point checking is switched on. It is rarely seen in normal Python.**

```python
print(issubclass(FloatingPointError, ArithmeticError))
```

Output:

```text
True
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `FloatingPointError` covers this case.

---

## 3. When should I use it?

You will meet it when using `fpectl` (removed) or libraries such as numpy with `np.seterr(all='raise')`.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`FloatingPointError` inherits from `ArithmeticError`.

```python
print(FloatingPointError.__mro__)
```

### Common causes

- Using `fpectl` (removed) or libraries such as NumPy with `np.seterr(all='raise')`.
- Special builds of Python.

### How to handle it

Usually not needed. Libraries like NumPy raise it when you ask them to treat floating-point warnings as errors:

```python
import numpy as np
np.seterr(all='raise')
```

---

## 5. Syntax and rules

```text
class FloatingPointError(ArithmeticError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
print(issubclass(FloatingPointError, ArithmeticError))
```

### Example 2: Catch it

```python
try:
    print(issubclass(FloatingPointError, ArithmeticError))
except FloatingPointError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(FloatingPointError, ArithmeticError))
```

### Example 4: Practice

Write a function that raises `FloatingPointError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Expecting it from plain Python division.

### Mistake 2: Confusing with `ZeroDivisionError`.

### Mistake 3: Ignoring NumPy error settings.

---

## 9. Edge cases

### 1. Plain Python float operations do not raise it.

### 2. `decimal` uses its own signals.

### 3. Almost exclusively used by third-party libraries.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| ArithmeticError | Parent |
| ZeroDivisionError | More common |
| NumPy | Library that can raise it |
| Floating-Point Numbers | Level 01 |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `FloatingPointError`.
- [ ] I know what usually causes it.
