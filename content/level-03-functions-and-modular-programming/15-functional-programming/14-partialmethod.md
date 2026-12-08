---
title: "partialmethod()"
type: python-function
level: 3
topic: 15
tags: [partialmethod]
---

## 1. What is it?

**`functools.partialmethod` is like `partial` but for methods inside classes. It prefills arguments and keeps the `self` behaviour.**

```python
from functools import partialmethod

class Cell:
    def __init__(self):
        self.alive = False

    def set_state(self, state):
        self.alive = state

    set_alive = partialmethod(set_state, True)
    set_dead = partialmethod(set_state, False)

c = Cell()
c.set_alive()
print(c.alive)
```

Output:

```text
True
```

---

## 2. Why does it exist?

`partial` does not bind `self` correctly when used as a class attribute. `partialmethod` fixes that.

---

## 3. When should I use it?

Use it to define several specialised methods from one general method.

---

## 4. How does it work?

```python
class Light:
    def __init__(self):
        self.level = 0

    def set(self, value):
        self.level = value

    off = partialmethod(set, 0)
    full = partialmethod(set, 100)

l = Light()
l.full()
print(l.level)           # 100
l.off()
print(l.level)           # 0
```

### Why not `partial`?

A plain `partial` object in a class is not a function, so Python does not pass `self`.

### Works with `classmethod` and `staticmethod`

```python
class A:
    @classmethod
    def make(cls, kind, size):
        return (cls.__name__, kind, size)

    small = partialmethod(make, size="S")
```

### Also for descriptors

`partialmethod` returns a descriptor that supports instance access.

---

## 5. Syntax and rules

```text
functools.partialmethod(func, *args, **keywords)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Two shortcuts

```python
from functools import partialmethod

class Counter:
    def __init__(self): self.n = 0
    def add(self, k): self.n += k
    inc = partialmethod(add, 1)
    dec = partialmethod(add, -1)

c = Counter()
c.inc(); c.inc(); c.dec()
print(c.n)
```

### Example 2: Config shortcuts

```python
class Logger:
    def log(self, level, msg):
        return f"[{level}] {msg}"
    info = partialmethod(log, "INFO")
    error = partialmethod(log, "ERROR")
print(Logger().info("ok"), Logger().error("bad"))
```

### Example 3: Compare with partial

```python
from functools import partial
class B:
    def f(self, x): return x
    g = partial(f, x=1)       # g(self) fails without binding
```

### Example 4: Practice

Create a `Temperature` class with `set_celsius` and `set_kelvin` partial methods.

---

## 8. Common mistakes

### Mistake 1: Using `partial` for methods.

### Mistake 2: Argument order mistakes.

### Mistake 3: Forgetting that `self` is passed automatically.

---

## 9. Edge cases

### 1. Supports `classmethod`/`staticmethod`.

### 2. Introduced in Python 3.4.

### 3. Result is a descriptor, not a function.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| partial() | For functions |
| Descriptors | How methods bind |
| Classes and Methods | Level 05 |
| Higher-Order Functions | Concept |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can define methods with `partialmethod`.
- [ ] I know why `partial` is not enough in classes.
