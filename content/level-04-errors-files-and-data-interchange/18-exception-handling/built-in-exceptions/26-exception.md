---
title: "Exception"
type: python-concept
level: 4
topic: 18
tags: [exception]
---

## 1. What is it?

**`Exception` is the base class for almost all built-in, non-system-exiting exceptions. Your custom exceptions should inherit from it.**

```python
class MyError(Exception):
    pass

try:
    raise MyError("something broke")
except Exception as e:
    print(type(e).__name__, e)
```

---

## 2. Why does it exist?

It separates ordinary program errors from system-level signals like `KeyboardInterrupt` and `SystemExit`.

---

## 3. When should I use it?

Use `except Exception` at program boundaries and `class MyError(Exception)` for your own errors.

---

## 4. How does it work?

```python
print(Exception.__mro__)         # (Exception, BaseException, object)
print(issubclass(ValueError, Exception))            # True
print(issubclass(KeyboardInterrupt, Exception))     # False
```

### Why catch `Exception`, not `BaseException`

`except Exception` lets Ctrl+C and `sys.exit()` pass through.

### Attributes

`args`, `with_traceback()`, `add_note()` (3.11+).

### Good use

```python
try:
    main()
except Exception:
    logging.exception("unexpected failure")
```

### Bad use

```python
except Exception:
    pass            # hides bugs
```

---

## 5. Syntax and rules

```text
class Exception(BaseException)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Custom

```python
class AppError(Exception): pass
try:
    raise AppError("x")
except Exception as e:
    print(isinstance(e, AppError))
```

### Example 2: Not caught

```python
try:
    raise KeyboardInterrupt
except Exception:
    print("not reached")
except BaseException:
    print("BaseException caught it")
```

### Example 3: Args

```python
print(Exception("a", 1).args)
```

### Example 4: Practice

List ten direct subclasses of `Exception` with `Exception.__subclasses__()`.

---

## 8. Common mistakes

### Mistake 1: Catching `Exception` and doing nothing.

### Mistake 2: Raising bare `Exception` everywhere.

### Mistake 3: Confusing with `BaseException`.

---

## 9. Edge cases

### 1. Excludes `SystemExit`, `KeyboardInterrupt`, `GeneratorExit`.

### 2. Is the natural base for custom errors.

### 3. `raise Exception` works but is too vague.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| BaseException | The root |
| Custom Exceptions | Subclassing |
| Exception Hierarchy | Tree |
| Error Handling Practices | Using it well |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
