---
title: "Exception Classes"
type: python-concept
level: 4
topic: 18
tags: [exception-classes]
---

## 1. What is it?

**Exception classes are ordinary classes that inherit from `BaseException` (usually `Exception`). You can add fields, methods and custom messages.**

```python
class ValidationError(Exception):
    def __init__(self, field, message):
        super().__init__(f"{field}: {message}")
        self.field = field
        self.message = message

try:
    raise ValidationError("email", "missing @")
except ValidationError as e:
    print(e.field, "|", e)
```

Output:

```text
email | email: missing @
```

---

## 2. Why does it exist?

Rich exceptions carry data (error codes, field names, values), so handlers can act on them instead of parsing text.

---

## 3. When should I use it?

Use when handlers need structured information.

---

## 4. How does it work?

### Design

```python
class AppError(Exception):
    """Base for app errors."""
    default_message = "application error"
    def __init__(self, message=None, *, code=None):
        super().__init__(message or self.default_message)
        self.code = code

class NotFound(AppError):
    default_message = "resource not found"

e = NotFound(code=404)
print(e, e.code)
```

### `args`

`Exception.__init__` stores arguments in `args`. Call `super().__init__(...)` so `str(e)` and pickling work.

### `__str__` and `__repr__`

```python
class E(Exception):
    def __str__(self):
        return "custom text"
```

### Pickling / multiprocessing

Custom `__init__` signatures with extra arguments need `args` to match, or define `__reduce__`.

### Context

```python
class RetryableError(AppError): pass     # marker class
```

---

## 5. Syntax and rules

```text
class E(Exception):
    def __init__(self, ..., ):
        super().__init__(msg)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Fields

```python
class HttpError(Exception):
    def __init__(self, status, text):
        super().__init__(f"{status} {text}")
        self.status = status
try:
    raise HttpError(500, "server error")
except HttpError as e:
    print(e.status)
```

### Example 2: Default message

```python
class Boom(Exception):
    def __init__(self, msg="boom!"):
        super().__init__(msg)
print(Boom())
```

### Example 3: `args`

```python
e = ValueError("a", 1)
print(e.args)
```

### Example 4: Practice

Create an exception with a numeric error code and a helper method `is_retryable()`.

---

## 8. Common mistakes

### Mistake 1: Not calling `super().__init__`.

### Mistake 2: Changing the `__init__` signature without care (pickling).

### Mistake 3: Storing only strings.

---

## 9. Edge cases

### 1. `args` is a tuple of constructor arguments.

### 2. `__str__` uses `args` by default.

### 3. Exceptions are normal objects.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Custom Exceptions | Purpose |
| Exception Attributes | Built-in fields |
| Exception Hierarchy | Inheritance |
| Classes (Level 05) | OOP basics |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write rich exception classes.
- [ ] I call `super().__init__`.
