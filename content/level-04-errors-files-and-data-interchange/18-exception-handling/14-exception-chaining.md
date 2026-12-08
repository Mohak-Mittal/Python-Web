---
title: "Exception Chaining"
type: python-concept
level: 4
topic: 18
tags: [exception-chaining]
---

## 1. What is it?

**Exception chaining links one exception to another that caused it. Python shows both in the traceback.**

```python
try:
    int("x")
except ValueError:
    raise RuntimeError("could not read setting")
```

The traceback says: "During handling of the above exception, another exception occurred".

---

## 2. Why does it exist?

When an error happens while handling another error, the original information must not be lost.

---

## 3. When should I use it?

Know it to read tracebacks and to control what is shown with `raise ... from ...`.

---

## 4. How does it work?

### Two kinds

| Attribute | Set when |
|---|---|
| `__context__` | A new exception is raised while handling another (implicit) |
| `__cause__` | You use `raise new from old` (explicit) |

```python
try:
    try:
        1 / 0
    except ZeroDivisionError:
        raise ValueError("bad input")
except ValueError as e:
    print(type(e.__context__).__name__)     # ZeroDivisionError
    print(e.__cause__)                      # None
```

### Messages in the traceback

- Implicit: "During handling of the above exception, another exception occurred".
- Explicit (`from`): "The above exception was the direct cause of the following exception".
- `from None`: hides the chain.

### Suppress

```python
raise ValueError("clean message") from None
```

`__suppress_context__` becomes `True`.

### Why it helps

You see the root cause and the high-level error together.

---

## 5. Syntax and rules

```text
e.__context__    e.__cause__    e.__suppress_context__
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Implicit

```python
try:
    try:
        {}["k"]
    except KeyError:
        raise RuntimeError("config error")
except RuntimeError as e:
    print(repr(e.__context__))
```

### Example 2: Explicit

```python
try:
    try:
        int("x")
    except ValueError as v:
        raise TypeError("bad") from v
except TypeError as e:
    print(e.__cause__ is not None)
```

### Example 3: Suppress

```python
try:
    try:
        1 / 0
    except ZeroDivisionError:
        raise ValueError("hidden") from None
except ValueError as e:
    print(e.__suppress_context__)
```

### Example 4: Practice

Create a chain of three exceptions and print each cause.

---

## 8. Common mistakes

### Mistake 1: Losing the original error.

### Mistake 2: Hiding useful context with `from None`.

### Mistake 3: Confusing `__cause__` and `__context__`.

---

## 9. Edge cases

### 1. Chains can be several levels deep.

### 2. Tracebacks print the chain oldest first.

### 3. Python sets `__context__` automatically.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| raise from | Explicit chaining |
| Re-Raising Exceptions | Bare raise |
| Tracebacks | Reading chains |
| Exception Attributes | The fields |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read chained tracebacks.
- [ ] I know both attributes.
