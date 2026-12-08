---
title: "raise from"
type: python-concept
level: 4
topic: 18
tags: [raise-from]
---

## 1. What is it?

**`raise NewError(...) from original` explicitly chains a new exception to the one that caused it.**

```python
def load_port(text):
    try:
        return int(text)
    except ValueError as e:
        raise ConfigError(f"invalid port {text!r}") from e
```

---

## 2. Why does it exist?

Higher-level code should see a meaningful error, while the low-level cause stays available for debugging.

---

## 3. When should I use it?

Use it when translating low-level errors into your library's own exceptions, or to say "this was the cause".

---

## 4. How does it work?

```python
class ConfigError(Exception):
    pass

try:
    try:
        int("abc")
    except ValueError as e:
        raise ConfigError("bad port") from e
except ConfigError as err:
    print(err)                    # bad port
    print(repr(err.__cause__))    # ValueError(...)
```

### Traceback wording

"The above exception was the direct cause of the following exception".

### `from None`

Hides the original (use when it would only confuse):

```python
try:
    value = data[key]
except KeyError:
    raise ValueError(f"unknown option {key!r}") from None
```

### The cause can be any exception (or `None`)

```python
raise RuntimeError("x") from ValueError("y")
```

### Library design

Convert low-level errors (`KeyError`, `OSError`) into your own documented exceptions while keeping the cause.

---

## 5. Syntax and rules

```text
raise NewException(...) from original
raise NewException(...) from None
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Translate

```python
class ParseError(Exception): pass

def parse(s):
    try:
        return int(s)
    except ValueError as e:
        raise ParseError(f"cannot parse {s!r}") from e

try:
    parse("zz")
except ParseError as e:
    print(e, "<-", type(e.__cause__).__name__)
```

### Example 2: Hide

```python
try:
    try:
        {}["x"]
    except KeyError:
        raise LookupError("no x") from None
except LookupError as e:
    print(e.__cause__)
```

### Example 3: Explicit cause

```python
try:
    raise RuntimeError("top") from OSError("disk")
except RuntimeError as e:
    print(e.__cause__)
```

### Example 4: Practice

Wrap a `FileNotFoundError` in your own `ConfigError` using `from`.

---

## 8. Common mistakes

### Mistake 1: Forgetting `from` when translating errors.

### Mistake 2: Using `from None` and losing debugging info.

### Mistake 3: Chaining unrelated errors.

---

## 9. Edge cases

### 1. `raise ... from e` sets `__cause__`.

### 2. The cause is shown even if the handler finished.

### 3. Chains can be inspected in code.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Exception Chaining | Concept |
| Custom Exceptions | Own error types |
| Re-Raising Exceptions | Keep the same error |
| Tracebacks | Chain display |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can translate errors with `raise ... from ...`.
- [ ] I know when to hide the cause.
