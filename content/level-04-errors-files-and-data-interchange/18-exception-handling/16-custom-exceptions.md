---
title: "Custom Exceptions"
type: python-concept
level: 4
topic: 18
tags: [custom-exceptions]
---

## 1. What is it?

**A custom exception is an exception class you define for your own program's errors.**

```python
class InsufficientFunds(Exception):
    pass

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientFunds(f"need {amount - balance} more")
    return balance - amount
```

---

## 2. Why does it exist?

Specific exception types let callers handle your errors precisely, without parsing messages.

---

## 3. When should I use it?

Create them for library and application errors. Use built-in exceptions for generic problems.

---

## 4. How does it work?

### Minimal

```python
class AppError(Exception):
    """Base class for all errors in this app."""

class ValidationError(AppError):
    pass

class NotFoundError(AppError):
    pass
```

### Catch the family

```python
try:
    run()
except AppError as e:
    print("app problem:", e)
```

### With extra data

```python
class HttpError(AppError):
    def __init__(self, status, message):
        super().__init__(f"{status}: {message}")
        self.status = status

try:
    raise HttpError(404, "page not found")
except HttpError as e:
    print(e.status, e)
```

### Naming

End with `Error` (`ConfigError`), inherit from `Exception` (not `BaseException`).

### One base per package

Callers can catch everything from your library with one `except`.

### Documentation

Say in docstrings which exceptions each function raises.

---

## 5. Syntax and rules

```text
class MyError(Exception): ...
raise MyError("message")
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Basic

```python
class TooYoungError(ValueError):
    pass

def vote(age):
    if age < 18:
        raise TooYoungError(f"{age} is under 18")
    return True

try:
    vote(15)
except TooYoungError as e:
    print(e)
```

### Example 2: With data

```python
class OutOfStock(Exception):
    def __init__(self, item):
        super().__init__(f"{item} is out of stock")
        self.item = item
try:
    raise OutOfStock("pen")
except OutOfStock as e:
    print(e.item)
```

### Example 3: Hierarchy

```python
class DBError(Exception): pass
class ConnectionLost(DBError): pass
print(issubclass(ConnectionLost, Exception))
```

### Example 4: Practice

Create an exception hierarchy for a shopping cart: `CartError`, `EmptyCartError`, `OutOfStockError`.

---

## 8. Common mistakes

### Mistake 1: Inheriting from `BaseException`.

### Mistake 2: Too many tiny exception classes.

### Mistake 3: Messages only in strings (no data).

---

## 9. Edge cases

### 1. Inheriting from a built-in (like `ValueError`) lets generic handlers work.

### 2. Custom exceptions are picklable if `__init__` args match `args`.

### 3. `__str__` can be overridden.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Exception Classes | Defining details |
| Exception Attributes | Fields |
| Exception Hierarchy | Where yours fit |
| raise Statement | Using them |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define custom exceptions and hierarchies.
- [ ] I choose sensible base classes.
