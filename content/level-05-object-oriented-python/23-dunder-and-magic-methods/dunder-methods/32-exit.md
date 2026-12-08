---
title: "__exit__()"
type: python-method
level: 5
topic: 23
tags: [exit]
---

## 1. What is it?

**`__exit__(self, exc_type, exc_value, traceback)` runs when a `with` block ends, whether normally or because of an exception. It does the clean-up.**

```python
class Resource:
    def __enter__(self):
        print("open")
        return self
    def __exit__(self, exc_type, exc, tb):
        print("close", exc_type.__name__ if exc_type else None)
        return False

with Resource():
    print("work")

try:
    with Resource():
        raise ValueError("boom")
except ValueError:
    print("handled outside")
```

```text
open
work
close None
open
close ValueError
handled outside
```

---

## 2. Why does it exist?

It guarantees clean-up (closing, unlocking, rolling back) and gives you a chance to inspect or even suppress exceptions.

---

## 3. When should I use it?

Define it with `__enter__`. Keep clean-up code here, not in `__del__`.

---

## 4. How does it work?

### The three arguments

- No exception: `(None, None, None)`.
- Exception: the type, the instance and the traceback.

### The return value

- Falsy (`None` / `False`): the exception **continues** to propagate.
- Truthy: the exception is **suppressed** and execution continues after the `with`.

```python
class Suppress:
    def __enter__(self): return self
    def __exit__(self, t, v, tb):
        return t is ZeroDivisionError

with Suppress():
    1 / 0
print("continued")
```

```text
continued
```

### Transactions

```python
class Transaction:
    def __init__(self): self.log = []
    def __enter__(self): self.log.append("begin"); return self
    def __exit__(self, t, v, tb):
        self.log.append("rollback" if t else "commit")
        return False

tx = Transaction()
try:
    with tx:
        raise KeyError("x")
except KeyError:
    pass
print(tx.log)
```

```text
['begin', 'rollback']
```

---

## 5. Syntax and rules

```python
def __exit__(self, exc_type, exc_value, traceback):
    # clean up
    return False        # or True to suppress
```

---

## 6. Parameters and return values

- `exc_type`, `exc_value`, `traceback`: details of the exception or `None`.
- Returns a truthy value to suppress the exception.

---

## 7. My practical examples

### Example 1: contextlib.suppress

```python
from contextlib import suppress
with suppress(FileNotFoundError):
    open("no_such_file.txt")
print("ok")
```

```text
ok
```

### Example 2: Exception in __exit__ replaces the original

```python
class Bad:
    def __enter__(self): return self
    def __exit__(self, *a): raise RuntimeError("cleanup failed")
try:
    with Bad():
        raise ValueError("original")
except RuntimeError as e:
    print(e, "| context:", repr(e.__context__))
```

```text
cleanup failed | context: ValueError('original')
```

### Example 3: Closing always

```python
class Closer:
    def __init__(self): self.closed = False
    def __enter__(self): return self
    def __exit__(self, *a): self.closed = True

c = Closer()
try:
    with c:
        1 / 0
except ZeroDivisionError:
    pass
print(c.closed)
```

```text
True
```

### Example 4: Practice

Create a `Retry` context manager that suppresses `ConnectionError` once and records that it happened.

---

## 8. Common mistakes

### Mistake 1: Returning `True` by accident.

A truthy return hides all exceptions. Return `False`/`None` unless you mean to suppress.

### Mistake 2: Wrong signature.

`__exit__` must accept three arguments; `def __exit__(self)` raises `TypeError` when the block ends.

### Mistake 3: Raising inside `__exit__` without care.

The new exception replaces the original; the old one is kept as `__context__`.

### Mistake 4: Doing risky work before cleanup.

Keep clean-up simple so it cannot fail halfway.

---

## 9. Edge cases

### 1. Return value of `with` block statements.

Statements like `return` inside a `with` still run `__exit__`.

### 2. `BaseException` types.

`KeyboardInterrupt` and `SystemExit` also reach `__exit__`.

### 3. `ExitStack.callback`.

Registers clean-up functions to run in reverse order.

### 4. Generators.

`@contextmanager` turns `try/yield/finally` into `__enter__` and `__exit__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __enter__() | Setup partner |
| Context Managers | Concept |
| contextlib | `suppress`, `ExitStack` |
| Exception Handling | try/finally |
| File Handling | Auto-close |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write `__exit__` that cleans up and optionally suppresses.
- [ ] I can explain exception flow through a `with`.
