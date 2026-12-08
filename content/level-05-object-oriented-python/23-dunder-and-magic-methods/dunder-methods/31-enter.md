---
title: "__enter__()"
type: python-method
level: 5
topic: 23
tags: [enter]
---

## 1. What is it?

**`__enter__(self)` runs at the start of a `with` block. The value it returns is bound to the name after `as`.**

```python
class Timer:
    def __enter__(self):
        print("start")
        return self
    def __exit__(self, exc_type, exc, tb):
        print("stop")

with Timer() as t:
    print("inside", type(t).__name__)
```

```text
start
inside Timer
stop
```

---

## 2. Why does it exist?

Setup and clean-up must be paired reliably. `with` guarantees the clean-up runs even if the code inside fails.

---

## 3. When should I use it?

Use it for resources: files, locks, connections, temporary settings, timers, transactions.

---

## 4. How does it work?

### What `with expr as name:` does

1. Evaluate `expr` to get a context manager `cm`.
2. Call `cm.__enter__()`; bind its result to `name`.
3. Run the block.
4. Call `cm.__exit__(exc_type, exc, tb)` always (see `__exit__`).

### What to return

Often `self`, but it can be any useful object (a file, a cursor, a connection).

```python
class Opened:
    def __init__(self, items): self.items = items
    def __enter__(self): return list(self.items)
    def __exit__(self, *a): return False

with Opened([1, 2]) as copy:
    copy.append(3)
    print(copy)
```

```text
[1, 2, 3]
```

### If `__enter__` raises

`__exit__` is **not** called, because the context was never entered.

```python
class Failing:
    def __enter__(self): raise RuntimeError("cannot enter")
    def __exit__(self, *a): print("exit")

try:
    with Failing():
        pass
except RuntimeError as e:
    print(e)
```

```text
cannot enter
```

---

## 5. Syntax and rules

```python
def __enter__(self):
    # acquire the resource
    return resource_or_self
```

---

## 6. Parameters and return values

- Only `self`; returns the object for `as`.

---

## 7. My practical examples

### Example 1: Temporary change

```python
import os
class Env:
    def __init__(self, k, v): self.k, self.v = k, v
    def __enter__(self):
        self.old = os.environ.get(self.k)
        os.environ[self.k] = self.v
        return self
    def __exit__(self, *a):
        if self.old is None: del os.environ[self.k]
        else: os.environ[self.k] = self.old

with Env("MY_MODE", "test"):
    print(os.environ["MY_MODE"])
print("MY_MODE" in os.environ)
```

```text
test
False
```

### Example 2: Multiple managers

```python
with Timer() as a, Timer() as b:
    print(a is b)
```

```text
start
start
False
stop
stop
```

### Example 3: Using contextlib

```python
from contextlib import contextmanager
@contextmanager
def banner(t):
    print("==", t)
    yield
    print("==")

with banner("demo"):
    print("body")
```

```text
== demo
body
==
```

### Example 4: Practice

Write a context manager that measures elapsed time with `time.perf_counter()` and stores it in `self.elapsed`.

---

## 8. Common mistakes

### Mistake 1: Forgetting to return a value.

`with Cm() as x:` gives `x = None` if `__enter__` returns nothing.

### Mistake 2: Doing work that can fail after acquiring resources.

If `__enter__` fails halfway, `__exit__` does not run. Clean up inside `__enter__` yourself.

### Mistake 3: Re-entering a single-use manager.

Many managers (generators from `@contextmanager`, files) cannot be reused after exit.

### Mistake 4: Using `with` for objects that have no `__enter__`.

`AttributeError: __enter__` (3.11+: `TypeError ... does not support the context manager protocol`).

---

## 9. Edge cases

### 1. Python 3.10 parenthesised syntax.

`with (A() as a, B() as b):` allows line breaks.

### 2. `ExitStack`.

`contextlib.ExitStack` manages a dynamic number of context managers.

### 3. Async version.

`async with` uses `__aenter__` and `__aexit__`.

### 4. Reentrant and reusable.

`threading.RLock` can be entered repeatedly by the same thread; most others cannot.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __exit__() | Clean-up partner |
| Context Managers | Concept |
| contextlib | `contextmanager` |
| File Handling | `with open` |
| Exception Handling | try/finally |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write a class-based context manager.
- [ ] I can explain the order of calls in a `with`.
