---
title: "Docstrings"
type: python-concept
level: 3
topic: 13
tags: [docstrings]
---

## 1. What is it?

**A docstring is a string placed as the first statement of a function (or module/class). It documents what the function does.**

```python
def area(w, h):
    """Return the area of a rectangle."""
    return w * h

print(area.__doc__)
help(area)
```

---

## 2. Why does it exist?

Docstrings let `help()`, editors and documentation tools explain your code without separate files.

---

## 3. When should I use it?

Write a docstring for every public function, class and module.

---

## 4. How does it work?

### One-line

```python
def square(n):
    """Return n squared."""
    return n * n
```

### Multi-line (Google style)

```python
def divide(a, b):
    """Divide a by b.

    Args:
        a: The dividend.
        b: The divisor (must not be zero).

    Returns:
        The quotient as a float.

    Raises:
        ZeroDivisionError: If b is zero.
    """
    return a / b
```

### Reading

```python
print(divide.__doc__)
help(divide)
```

### Tips

- First line: short summary in the imperative ("Return ...").
- Blank line, then details.
- Use triple double quotes.
- Examples can use `doctest`:

```python
def double(x):
    """Return x doubled.

    >>> double(4)
    8
    """
    return x * 2
```

---

## 5. Syntax and rules

```text
def f():
    """Summary line.

    Details.
    """
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Show docs

```python
print(len.__doc__[:30])
```

### Example 2: Your function

```python
def greet(name):
    """Return a greeting for name."""
    return "Hello, " + name
help(greet)
```

### Example 3: doctest

```python
import doctest
def inc(x):
    """
    >>> inc(1)
    2
    """
    return x + 1
print(doctest.testmod())
```

### Example 4: Practice

Add Google-style docstrings to three of your functions.

---

## 8. Common mistakes

### Mistake 1: Putting the docstring after code.

### Mistake 2: Describing how instead of what.

### Mistake 3: Outdated docstrings.

---

## 9. Edge cases

### 1. Docstring becomes `__doc__`.

### 2. `python -OO` removes docstrings.

### 3. Classes and modules have docstrings too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Documentation Conventions | Style rules |
| help() | Reads docstrings |
| Function Attributes | `__doc__` |
| doctest | Tests in docstrings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I write docstrings for my functions.
- [ ] I can read them with `help()`.
