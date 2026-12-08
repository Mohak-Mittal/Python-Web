---
title: "Exception Hierarchy"
type: python-concept
level: 4
topic: 18
tags: [exception-hierarchy]
---

## 1. What is it?

**The exception hierarchy is the tree of exception classes. All exceptions inherit from `BaseException`; most programs catch `Exception` and its subclasses.**

```text
BaseException
├── SystemExit
├── KeyboardInterrupt
├── GeneratorExit
└── Exception
    ├── ArithmeticError  (ZeroDivisionError, OverflowError, ...)
    ├── LookupError      (IndexError, KeyError)
    ├── OSError          (FileNotFoundError, PermissionError, ...)
    ├── ValueError       (UnicodeError)
    ├── TypeError
    ├── AttributeError
    ├── NameError        (UnboundLocalError)
    ├── ImportError      (ModuleNotFoundError)
    ├── RuntimeError     (NotImplementedError, RecursionError)
    ├── StopIteration
    ├── SyntaxError      (IndentationError -> TabError)
    └── Warning          (DeprecationWarning, UserWarning, ...)
```

---

## 2. Why does it exist?

Because of inheritance, one `except` can catch a whole family: `except LookupError` handles both `IndexError` and `KeyError`.

---

## 3. When should I use it?

Use it to choose how general or specific a handler should be.

---

## 4. How does it work?

### Inspect

```python
print(KeyError.__mro__)
print(issubclass(KeyError, LookupError))      # True
print(issubclass(KeyboardInterrupt, Exception))   # False
```

### Catch a family

```python
try:
    data = [1, 2]
    data[5]
except LookupError as e:
    print("lookup problem:", type(e).__name__)
```

### Order of handlers

Put **specific** handlers before **general** ones:

```python
try:
    ...
except FileNotFoundError:
    ...
except OSError:
    ...
except Exception:
    ...
```

### Why not `BaseException`?

It also catches `KeyboardInterrupt` and `SystemExit`, which you normally want to let through.

### List subclasses

```python
print([c.__name__ for c in LookupError.__subclasses__()])
```

---

## 5. Syntax and rules

```text
BaseException -> Exception -> specific classes
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Family catch

```python
try:
    {}["x"]
except LookupError:
    print("lookup error family")
```

### Example 2: MRO

```python
print([c.__name__ for c in ZeroDivisionError.__mro__])
```

### Example 3: Subclass check

```python
print(issubclass(FileNotFoundError, OSError))
```

### Example 4: Practice

Draw the hierarchy of at least ten exceptions from `dir(__builtins__)`.

---

## 8. Common mistakes

### Mistake 1: Catching `BaseException`.

### Mistake 2: Putting a general handler before a specific one.

### Mistake 3: Not knowing the family.

---

## 9. Edge cases

### 1. `OSError` has aliases: `IOError`, `EnvironmentError`.

### 2. `Exception` excludes exit signals.

### 3. `ExceptionGroup` is a newer branch (3.11).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Exceptions | What they are |
| except Statement | Matching |
| Built-in Exceptions | Individual notes |
| Custom Exceptions | Extending the tree |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know the main exception families.
- [ ] I order handlers specific-to-general.
