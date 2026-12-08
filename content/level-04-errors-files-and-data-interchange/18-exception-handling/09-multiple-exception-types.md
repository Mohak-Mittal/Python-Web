---
title: "Multiple Exception Types"
type: python-concept
level: 4
topic: 18
tags: [multiple-exception-types]
---

## 1. What is it?

**You can catch several exception types in one handler by giving a tuple: `except (TypeError, ValueError):`.**

```python
try:
    number = int(value)
except (TypeError, ValueError):
    number = 0
```

---

## 2. Why does it exist?

When different errors need the same response, one handler avoids repeated code.

---

## 3. When should I use it?

Use it for related failures such as `(TypeError, ValueError)` when converting input.

---

## 4. How does it work?

```python
def to_int(x):
    try:
        return int(x)
    except (TypeError, ValueError) as e:
        print("could not convert:", type(e).__name__)
        return None

print(to_int("5"), to_int("a"), to_int(None))
```

### Parentheses are required

```python
except TypeError, ValueError:       # SyntaxError in Python 3 (before 3.14)
except (TypeError, ValueError):     # correct
```

(Python 3.14 allows the unparenthesised form when not using `as`.)

### Use a family class instead

```python
except LookupError:                 # IndexError and KeyError
except ArithmeticError:             # ZeroDivisionError, OverflowError, ...
except OSError:                     # many file/system errors
```

### Check which one happened

```python
except (KeyError, IndexError) as e:
    if isinstance(e, KeyError):
        ...
```

### Store a group

```python
CONVERSION_ERRORS = (TypeError, ValueError)
try:
    ...
except CONVERSION_ERRORS:
    ...
```

---

## 5. Syntax and rules

```text
except (ErrorA, ErrorB) as e:
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Conversion

```python
for v in ["3", "x", None]:
    try:
        print(int(v))
    except (TypeError, ValueError):
        print("invalid", v)
```

### Example 2: Constant

```python
LOOKUP = (KeyError, IndexError)
try:
    [][0]
except LOOKUP as e:
    print(type(e).__name__)
```

### Example 3: Family

```python
try:
    {}["a"]
except LookupError:
    print("covered by the family")
```

### Example 4: Practice

Write a function that catches `ZeroDivisionError` and `OverflowError` in one handler.

---

## 8. Common mistakes

### Mistake 1: Forgetting the parentheses.

### Mistake 2: Using a list instead of a tuple.

### Mistake 3: Catching unrelated types together.

---

## 9. Edge cases

### 1. The tuple can be a variable.

### 2. Nested tuples work.

### 3. Python 3.14 relaxed the parentheses rule.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Multiple Exception Handlers | Separate handlers |
| Exception Hierarchy | Family classes |
| except Statement | Syntax |
| ExceptionGroup | Multiple errors at once |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can handle several types in one clause.
- [ ] I can use families.
