---
title: "except Statement"
type: python-concept
level: 4
topic: 18
tags: [except-statement]
---

## 1. What is it?

**The `except` clause says which exceptions to catch and what to do. You can bind the exception to a name with `as`.**

```python
try:
    open("missing.txt")
except FileNotFoundError as error:
    print("Problem:", error)
```

---

## 2. Why does it exist?

Different failures need different responses. `except` selects the failures you can handle.

---

## 3. When should I use it?

Catch the most **specific** exception you can handle meaningfully.

---

## 4. How does it work?

### Forms

```python
except ValueError:                    # one type
except (KeyError, IndexError):        # several types
except ValueError as e:               # with the object
except Exception as e:                # broad (use at boundaries)
except:                               # bare: catches even Ctrl+C (avoid)
```

### The exception object

```python
try:
    int("x")
except ValueError as e:
    print(e)                # message
    print(e.args)           # tuple of arguments
    print(repr(e))
```

`e` is deleted when the `except` block ends.

### What to do in a handler

- Recover (default value, retry).
- Log and continue.
- Convert to a better error (`raise NewError from e`).
- Re-raise (`raise`).

### Do not hide errors

```python
except Exception:
    pass            # silent failure: avoid
```

### Handler order

Python uses the first matching handler.

---

## 5. Syntax and rules

```text
except Type:
except (A, B) as e:
except Exception as e:
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Name binding

```python
try:
    [].pop()
except IndexError as e:
    print("Error message:", e)
```

### Example 2: Several types

```python
try:
    {}["k"]
except (KeyError, IndexError) as e:
    print(type(e).__name__)
```

### Example 3: Default

```python
def to_int(text, default=0):
    try:
        return int(text)
    except ValueError:
        return default
print(to_int("5"), to_int("x"))
```

### Example 4: Practice

Write a function that reads a number from a string and returns `None` on failure, logging the error message.

---

## 8. Common mistakes

### Mistake 1: Bare `except:`.

### Mistake 2: Catching `Exception` everywhere.

### Mistake 3: Using the variable after the block (it is deleted).

---

## 9. Edge cases

### 1. `except*` is for exception groups.

### 2. A handler can raise another exception.

### 3. The name `e` is unbound after the block.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| try Statement | Structure |
| Multiple Exception Handlers | Several `except` |
| Re-Raising Exceptions | `raise` |
| Exception Attributes | `args`, `__cause__` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write targeted `except` clauses.
- [ ] I use the exception object.
