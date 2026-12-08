---
title: "Documentation Conventions"
type: python-concept
level: 1
topic: 2
tags: [documentation-conventions]
---

## 1. What is it?

**Documentation conventions are agreed rules for writing explanations about your code so everyone can read them easily.**

In Python, the most important convention is the **docstring**: a string placed as the first statement of a module, class or function that describes it.

```python
def add(a, b):
    """Return the sum of a and b."""
    return a + b
```

The rules are described in **PEP 257** (docstrings) and **PEP 8** (style).

---

## 2. Why does it exist?

Teams read each other's code. Shared conventions mean:

- Tools like `help()` can show your documentation.
- Documentation generators (Sphinx, pdoc) can build web pages automatically.
- New people understand code faster.

---

## 3. When should I use it?

Write a docstring for:

- Every module (at the top of the file).
- Every public function and class.
- Every public method.

Small private helpers may only need a short comment.

---

## 4. How does it work?

### One-line docstring

```python
def square(n):
    """Return n multiplied by itself."""
    return n * n
```

### Multi-line docstring

```python
def divide(a, b):
    """Divide a by b.

    Args:
        a: The number to divide.
        b: The number to divide by (must not be zero).

    Returns:
        The result of a / b.

    Raises:
        ZeroDivisionError: If b is zero.
    """
    return a / b
```

### Reading a docstring

```python
print(square.__doc__)
help(square)
```

### Popular styles

| Style | Looks like |
|---|---|
| Google style | `Args:`, `Returns:` |
| NumPy style | Underlined headings like `Parameters` |
| reStructuredText (Sphinx) | `:param a:` and `:returns:` |

Pick one style and use it everywhere in a project.

---

## 5. Syntax and rules

Rules (PEP 257):

1. Use triple double quotes `"""` for docstrings.
2. The first line is a short summary that ends with a full stop.
3. For multi-line docstrings, leave a blank line after the summary.
4. Write in the imperative mood: "Return the sum," not "Returns the sum."
5. Closing quotes go on their own line for multi-line docstrings.

---

## 6. Parameters and return values

A docstring is stored in the object's `__doc__` attribute. Reading it returns a `str` (or `None` if there is no docstring).

---

## 7. My practical examples

### Example 1: Module docstring

```python
"""Utilities for working with temperatures."""

def to_fahrenheit(c):
    """Convert Celsius to Fahrenheit."""
    return c * 9 / 5 + 32

print(to_fahrenheit(100))
```

Output:

```text
212.0
```

### Example 2: Class docstring

```python
class Student:
    """A student with a name and marks."""

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks
```

### Example 3: Show the docstring

```python
print(Student.__doc__)
```

### Example 4: Practice

Write a function with a Google-style docstring including Args and Returns, then view it with `help()`.

---

## 8. Common mistakes

### Mistake 1: Writing a docstring after the code

It must be the first statement to count.

### Mistake 2: Describing how instead of what

A docstring says what the function does, not every step.

### Mistake 3: Mixing styles

Choose one docstring style per project.

### Mistake 4: Leaving docstrings out

`help()` then shows nothing useful.

---

## 9. Edge cases

### 1. A docstring is a real string

It uses memory, though the cost is tiny.

### 2. Raw docstrings

Use `r"""..."""` when the docstring contains backslashes.

### 3. Python `-OO` mode removes docstrings

Do not rely on them at run time.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Docstring | Documentation inside code |
| PEP 257 | Docstring conventions |
| PEP 8 | Style guide |
| Comments | Notes ignored by Python |
| Sphinx | Tool that builds documentation from docstrings |
| help() | Shows docstrings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write a one-line and multi-line docstring.
- [ ] I can read docstrings with `help()` and `__doc__`.
- [ ] I follow one docstring style.
