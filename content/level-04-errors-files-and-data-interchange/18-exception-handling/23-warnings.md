---
title: "Warnings"
type: python-concept
level: 4
topic: 18
tags: [warnings]
---

## 1. What is it?

**A warning is a message that something might be wrong or outdated, but the program keeps running.**

```python
import warnings

warnings.warn("old_function is deprecated", DeprecationWarning)
print("program continues")
```

---

## 2. Why does it exist?

Not every problem should stop a program. Warnings tell developers about deprecated features, risky behaviour and probable mistakes.

---

## 3. When should I use it?

Use warnings for deprecations, suspicious usage and non-fatal issues. Use exceptions for real failures.

---

## 4. How does it work?

### Categories

| Category | Meaning |
|---|---|
| `UserWarning` | Default for `warnings.warn` |
| `DeprecationWarning` | Feature will be removed (for developers) |
| `FutureWarning` | Behaviour will change (for users) |
| `RuntimeWarning` | Suspicious runtime behaviour |
| `SyntaxWarning` | Suspicious syntax |
| `ResourceWarning` | Unclosed resources |
| `ImportWarning` | Import problems |
| `UnicodeWarning` | Unicode issues |
| `BytesWarning` | Bytes/str mix (`-b`) |

### Default display

By default, each warning location is shown once. `DeprecationWarning` is hidden unless triggered in `__main__` or under test runners.

### Turn into errors

```text
python -W error script.py
```

### Typical sources

```python
import warnings
def old():
    warnings.warn("old() is deprecated, use new()", DeprecationWarning, stacklevel=2)
```

`stacklevel=2` points to the caller's line.

---

## 5. Syntax and rules

```text
warnings.warn(message, category=UserWarning, stacklevel=1)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Basic

```python
import warnings
warnings.warn("careful!")
print("still running")
```

### Example 2: Deprecation

```python
import warnings
def old():
    warnings.warn("use new()", DeprecationWarning, stacklevel=2)
```

### Example 3: Runtime warning

```python
import warnings
def ratio(a, b):
    if b < 1e-9:
        warnings.warn("denominator is very small", RuntimeWarning)
    return a / b if b else float("inf")
print(ratio(1, 0))
```

### Example 4: Practice

Mark a function as deprecated and make a test fail when it is called.

---

## 8. Common mistakes

### Mistake 1: Using warnings for real errors.

### Mistake 2: Hidden deprecation warnings.

### Mistake 3: Ignoring warnings until upgrade day.

---

## 9. Edge cases

### 1. Warnings are shown once per location by default.

### 2. `-W` flag and filters control them.

### 3. Warning classes are exception subclasses.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| warnings Module | The tools |
| Warning (built-in note) | Base class |
| DeprecationWarning | Common type |
| Error Handling Practices | When to warn |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know the warning categories.
- [ ] I can issue warnings with `stacklevel`.
