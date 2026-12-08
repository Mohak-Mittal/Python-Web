---
title: "Constructors"
type: python-concept
level: 5
topic: 21
tags: [constructors]
---

## 1. What is it?

**A constructor is the code that builds and sets up a new object when you call a class.** In Python this is a two-step process: `__new__` creates the empty object, then `__init__` fills it in.

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

p = Point(1, 2)       # this call triggers construction
print(p.x, p.y)
```

```text
1 2
```

People usually say "constructor" for `__init__`, but strictly it is the initializer.

---

## 2. Why does it exist?

A new object should start in a valid state. A constructor lets you require the information an object needs (a name, an id) so it never exists half-built.

---

## 3. When should I use it?

Write `__init__` whenever objects need starting data. For alternative ways to build objects, add class methods. Override `__new__` only for special cases such as singletons or immutable subclasses.

---

## 4. How does it work?

### What `Point(1, 2)` really does

1. `Point.__call__` (really `type.__call__`) starts.
2. It calls `Point.__new__(Point, 1, 2)` which returns a blank object.
3. If that object is an instance of `Point`, it calls `obj.__init__(1, 2)`.
4. The finished object is returned.

```python
class Trace:
    def __new__(cls, *args):
        print("1. __new__", args)
        return super().__new__(cls)
    def __init__(self, *args):
        print("2. __init__", args)

t = Trace(5)
```

```text
1. __new__ (5,)
2. __init__ (5,)
```

### Only one `__init__`

Python has no overloaded constructors. Use default values, `*args`, or class methods.

```python
class Rect:
    def __init__(self, w, h=None):
        self.w = w
        self.h = w if h is None else h

print(Rect(3).h, Rect(3, 5).h)
```

```text
3 5
```

---

## 5. Syntax and rules

```python
class C:
    def __init__(self, a, b=0):
        self.a = a
        self.b = b

obj = C(1)          # constructor call
```

`__init__` must return `None`; returning anything else raises `TypeError`.

---

## 6. Parameters and return values

- First parameter `self` is the new object.
- Other parameters come from the call `C(...)`.
- Return value must be `None`.

---

## 7. My practical examples

### Example 1: Required and default values

```python
class User:
    def __init__(self, name, role="guest"):
        self.name = name
        self.role = role

print(User("Asha").role, User("Ravi", "admin").role)
```

```text
guest admin
```

### Example 2: Validation in the constructor

```python
class Age:
    def __init__(self, n):
        if n < 0:
            raise ValueError("age cannot be negative")
        self.n = n

Age(-1)
```

```text
ValueError: age cannot be negative
```

### Example 3: Named constructor

```python
class Color:
    def __init__(self, r, g, b):
        self.rgb = (r, g, b)
    @classmethod
    def from_hex(cls, h):
        h = h.lstrip("#")
        return cls(*(int(h[i:i+2], 16) for i in (0, 2, 4)))

print(Color.from_hex("#ff8000").rgb)
```

```text
(255, 128, 0)
```

### Example 4: Practice

Create a `Temperature` class that can be built from Celsius normally and from Fahrenheit through a class method.

---

## 8. Common mistakes

### Mistake 1: Returning a value from `__init__`.

`return self` inside `__init__` raises `TypeError: __init__() should return None`. The object is returned for you by the class call.

### Mistake 2: Trying to define two `__init__` methods.

The second definition replaces the first. Python has no overloading; use defaults or class methods for alternative signatures.

### Mistake 3: Doing heavy work in the constructor.

Opening files or network calls in `__init__` makes objects slow to create and hard to test. Keep construction light and do the work in separate methods.

### Mistake 4: Forgetting to call the parent constructor.

A subclass `__init__` that does not call `super().__init__()` leaves the parent's attributes unset, producing `AttributeError` later.

---

## 9. Edge cases

### 1. If `__init__` raises, the object is discarded.

The caller never receives it. Any partial setup done before the error is lost with it.

### 2. `__new__` can return a different object.

If `__new__` returns something that is not an instance of the class, `__init__` is skipped.

### 3. Classes without `__init__` still work.

They inherit `object.__init__`, which accepts no extra arguments, so `Empty(5)` raises `TypeError`.

### 4. `__init__` can be called again manually.

`obj.__init__(...)` re-runs initialisation on an existing object. It is legal but rarely a good idea.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __init__() | The initializer |
| __new__() | The real creator |
| Object Creation | Step 1 |
| Object Initialization | Step 2 |
| Class Methods | Alternative constructors |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain the `__new__` then `__init__` sequence.
- [ ] I can create objects with defaults and alternative constructors.
