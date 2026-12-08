---
title: "Error Handling Practices"
type: python-concept
level: 4
topic: 18
tags: [error-handling-practices]
---

## 1. What is it?

**Error handling practices are the habits that make programs fail gracefully and make bugs easy to find.**

```python
try:
    value = int(text)
except ValueError:
    logging.warning("bad number %r", text)
    value = None
```

---

## 2. Why does it exist?

Good handling keeps programs reliable and debuggable; bad handling hides problems.

---

## 3. When should I use it?

Apply these rules whenever you write `try`, `except` or `raise`.

---

## 4. How does it work?

### Do

1. **Catch specific exceptions** (`except FileNotFoundError`).
2. **Keep `try` blocks small.**
3. **Handle only what you can fix**; let the rest propagate.
4. **Log with context** (`logging.exception`).
5. **Use `else` and `finally`** for success paths and cleanup.
6. **Use `with`** for resources.
7. **Raise clear exceptions** with helpful messages.
8. **Create custom exceptions** for libraries.
9. **Chain** with `raise ... from`.
10. **Validate early** and fail fast.

### Do not

- Bare `except:` or silent `except Exception: pass`.
- Use exceptions for ordinary flow when a simple `if` works.
- Return error codes mixed with data (`-1`).
- Catch exceptions you cannot handle.
- Print errors instead of logging them in real programs.

### Boundaries

At the top of a program, catch everything, log it and exit with a clear message and non-zero exit code:

```python
import logging, sys

def main():
    ...

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        sys.exit(130)
    except Exception:
        logging.exception("fatal error")
        sys.exit(1)
```

### Retry pattern

```python
for attempt in range(3):
    try:
        return fetch()
    except TimeoutError:
        if attempt == 2:
            raise
```

### Resource safety

Prefer `with open(...)`, `with lock:` over manual cleanup.

---

## 5. Syntax and rules

```text
specific except + small try + logging + cleanup
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Specific

```python
def read(path):
    try:
        with open(path, encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return ""
```

### Example 2: Boundary

```python
import sys
def main():
    raise ValueError("demo")
try:
    main()
except Exception as e:
    print("fatal:", e, file=sys.stderr)
```

### Example 3: Retry

```python
def attempt(n):
    for i in range(n):
        try:
            if i < 2:
                raise ConnectionError("fail")
            return "ok"
        except ConnectionError:
            continue
print(attempt(5))
```

### Example 4: Practice

Review one of your programs and replace bare `except:` clauses with specific handlers and logging.

---

## 8. Common mistakes

### Mistake 1: Silent failures.

### Mistake 2: Over-broad handlers.

### Mistake 3: Printing instead of logging.

---

## 9. Edge cases

### 1. Fail fast in libraries; recover at application boundaries.

### 2. Document raised exceptions.

### 3. Test the error paths.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| try Statement | Tools |
| Custom Exceptions | Library errors |
| logging (Level 09) | Recording errors |
| with Statement | Cleanup |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can follow good error-handling rules.
- [ ] I log errors with context.
