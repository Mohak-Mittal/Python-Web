---
title: "raise Statement"
type: python-concept
level: 4
topic: 18
tags: [raise-statement]
---

## 1. What is it?

**The `raise` statement triggers an exception on purpose.**

```python
def set_age(age):
    if age < 0:
        raise ValueError("age cannot be negative")
    return age

set_age(-5)
```

```text
ValueError: age cannot be negative
```

---

## 2. Why does it exist?

Functions must report invalid input and impossible situations instead of returning wrong results silently.

---

## 3. When should I use it?

Raise when your function cannot do its job: bad arguments, missing resources, violated rules.

---

## 4. How does it work?

### Forms

```python
raise ValueError                       # class (Python creates the object)
raise ValueError("message")            # object with a message
raise ValueError("bad", 42)            # several arguments
raise                                  # inside except: re-raise current
raise NewError("x") from original      # chain
raise NewError("x") from None          # hide the cause
```

### Choose the right type

| Situation | Exception |
|---|---|
| Wrong value | `ValueError` |
| Wrong type | `TypeError` |
| Missing key/item | `KeyError` / `IndexError` |
| Not implemented | `NotImplementedError` |
| Invalid state | `RuntimeError` |
| Your own rule | custom exception |

### Good messages

State what was wrong and what was expected:

```python
raise ValueError(f"age must be >= 0, got {age}")
```

### Validate early

```python
def area(w, h):
    if w <= 0 or h <= 0:
        raise ValueError("width and height must be positive")
    return w * h
```

---

## 5. Syntax and rules

```text
raise ExceptionType("message")
raise
raise X from Y
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Validate

```python
def sqrt(x):
    if x < 0:
        raise ValueError(f"cannot take sqrt of {x}")
    return x ** 0.5
try:
    sqrt(-4)
except ValueError as e:
    print(e)
```

### Example 2: Not implemented

```python
class Shape:
    def area(self):
        raise NotImplementedError("subclass must implement area")
```

### Example 3: Type check

```python
def add(a, b):
    if not isinstance(a, (int, float)):
        raise TypeError("a must be a number")
    return a + b
```

### Example 4: Practice

Write `divide(a, b)` that raises `ValueError` for `b == 0` with a clear message.

---

## 8. Common mistakes

### Mistake 1: Vague messages.

### Mistake 2: Raising `Exception` directly.

### Mistake 3: Using exceptions for normal control flow.

---

## 9. Edge cases

### 1. `raise` with a class creates an instance without arguments.

### 2. Only exceptions (BaseException subclasses) can be raised.

### 3. Raising inside `finally` replaces the current exception.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Re-Raising Exceptions | Bare `raise` |
| raise from | Chaining |
| Custom Exceptions | Own types |
| assert | Quick checks |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can raise appropriate exceptions with clear messages.
- [ ] I validate arguments early.
