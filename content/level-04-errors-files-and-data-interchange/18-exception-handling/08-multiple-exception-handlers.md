---
title: "Multiple Exception Handlers"
type: python-concept
level: 4
topic: 18
tags: [multiple-exception-handlers]
---

## 1. What is it?

**Multiple exception handlers use several `except` clauses after one `try`, each handling a different error type.**

```python
try:
    value = int(input("Number: "))
    print(100 / value)
except ValueError:
    print("Not a number")
except ZeroDivisionError:
    print("Zero not allowed")
```

---

## 2. Why does it exist?

Different errors need different messages or recovery steps.

---

## 3. When should I use it?

Use separate handlers when the responses differ. Combine types in one handler when the response is the same.

---

## 4. How does it work?

### Rules

- Python checks handlers top to bottom and runs the **first** match.
- Put specific classes before general ones.
- At most one handler runs.

```python
try:
    open("data.txt")
except FileNotFoundError:
    print("file missing")
except PermissionError:
    print("no permission")
except OSError as e:
    print("other OS problem:", e)
```

### Wrong order

```python
try:
    ...
except Exception:          # catches everything first
    ...
except ValueError:         # never reached
    ...
```

Linters report the unreachable handler.

### Shared handler

```python
except (ValueError, TypeError):
    ...
```

### Final catch-all

At the boundary of a program (main loop, web request) a final `except Exception` logs and keeps the service alive.

---

## 5. Syntax and rules

```text
try: ...
except A: ...
except B: ...
except C: ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Ordered

```python
def read(p):
    try:
        return open(p).read()
    except FileNotFoundError:
        return "missing"
    except OSError:
        return "other"
print(read("nothing.txt"))
```

### Example 2: Types

```python
def convert(x):
    try:
        return int(x)
    except ValueError:
        return "bad value"
    except TypeError:
        return "bad type"
print(convert("a"), convert(None), convert("7"))
```

### Example 3: First match wins

```python
try:
    1 / 0
except ArithmeticError:
    print("arithmetic")
except ZeroDivisionError:
    print("never printed")
```

### Example 4: Practice

Write handlers for `KeyError`, `IndexError` and a general `LookupError`.

---

## 8. Common mistakes

### Mistake 1: General handler first.

### Mistake 2: Too many handlers.

### Mistake 3: Identical bodies in several handlers.

---

## 9. Edge cases

### 1. Only one handler runs.

### 2. Handlers can be combined with a tuple.

### 3. `else` and `finally` follow all handlers.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Multiple Exception Types | One handler, many types |
| Exception Hierarchy | Ordering |
| except Statement | Basics |
| Error Handling Practices | Style |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write ordered handlers.
- [ ] I avoid unreachable ones.
