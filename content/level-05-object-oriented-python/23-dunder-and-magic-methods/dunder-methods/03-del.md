---
title: "__del__()"
type: python-method
level: 5
topic: 23
tags: [del]
---

## 1. What is it?

**`__del__(self)` is the finaliser: Python may call it when an object is about to be destroyed.**

```python
class Resource:
    def __init__(self, name): self.name = name
    def __del__(self): print("releasing", self.name)

r = Resource("db")
del r
print("after")
```

```text
releasing db
after
```

(See the OOP Fundamentals note for the beginner view; this note covers the data-model details.)

---

## 2. Why does it exist?

It is a last-chance hook for objects that own something outside Python's memory. In practice context managers are far more reliable.

---

## 3. When should I use it?

Use it only as a safety net, for example to warn about an unclosed resource. Never rely on it for required cleanup.

---

## 4. How does it work?

### Data-model facts

- Called when the reference count reaches zero (CPython) or when the cycle collector frees the object.
- Called **at most once** per object.
- Exceptions inside it are ignored (printed to `stderr`).
- Not guaranteed at interpreter exit.

### Safer alternatives

```python
import weakref

class Handle:
    pass

def cleanup(name): print("cleaned", name)

h = Handle()
weakref.finalize(h, cleanup, "handle-1")
del h
```

```text
cleaned handle-1
```

`weakref.finalize` runs the callback when the object dies and is more predictable (it also runs at exit).

### Context manager

```python
from contextlib import contextmanager

@contextmanager
def opened(name):
    print("open", name)
    try:
        yield name
    finally:
        print("close", name)

with opened("f"):
    print("use")
```

```text
open f
use
close f
```

---

## 5. Syntax and rules

```python
def __del__(self):
    ...        # keep it small; never raise
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Replacing a reference

```python
a = Resource("one")
a = Resource("two")
print("end")
```

```text
releasing one
end
```

### Example 2: Exception inside __del__ is ignored

```python
import sys, io
class Bad:
    def __del__(self): raise RuntimeError("oops")

old = sys.stderr
sys.stderr = io.StringIO()
b = Bad()
del b
msg = sys.stderr.getvalue()
sys.stderr = old
print("Exception ignored" in msg)
```

```text
True
```

### Example 3: Called once only

```python
class Once:
    def __del__(self): print("finalised")
o = Once()
del o
```

```text
finalised
```

### Example 4: Practice

Implement a counter of live objects using `__init__` and `__del__`, then compare with a `weakref.WeakSet`.

---

## 8. Common mistakes

### Mistake 1: Relying on it for essential cleanup.

Interpreter exit, cycles and other Python implementations can delay or skip it. Use `with` or `try/finally`.

### Mistake 2: Raising exceptions in it.

They cannot be caught by your code; Python prints "Exception ignored in ...".

### Mistake 3: Resurrecting objects.

Storing `self` somewhere inside `__del__` keeps the object alive; Python allows it but does not call `__del__` again.

### Mistake 4: Accessing globals at shutdown.

Modules may be torn down, so names can be `None`. Keep what you need on `self`.

---

## 9. Edge cases

### 1. `del x` is not `x.__del__()`.

`del` only removes a name.

### 2. PEP 442 (3.4).

Objects in reference cycles with `__del__` are now collected safely.

### 3. Generators and coroutines use `close()`.

They have their own finalisation via `GeneratorExit`.

### 4. `weakref.finalize` is cancelable.

Call `.detach()` to cancel the callback.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __del__() | OOP Fundamentals note |
| Object Destruction | Process |
| weakref | Finalize |
| Context Managers | Better cleanup |
| Memory Management | Reference counts |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain the limits of `__del__`.
- [ ] I can use `weakref.finalize` or `with` for cleanup.
