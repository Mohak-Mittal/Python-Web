---
title: "__new__()"
type: python-method
level: 5
topic: 23
tags: [new]
---

## 1. What is it?

**`__new__` is the static method that actually creates a new object. It runs before `__init__` and receives the class as its first argument.**

```python
class Thing:
    def __new__(cls, *args):
        print("creating", cls.__name__)
        return super().__new__(cls)
    def __init__(self, name):
        print("initialising", name)
        self.name = name

t = Thing("box")
```

```text
creating Thing
initialising box
```

---

## 2. Why does it exist?

Some jobs must happen **at creation**: returning an existing object (singleton, cache), or building immutable types (`int`, `str`, `tuple`) whose value cannot change in `__init__`.

---

## 3. When should I use it?

Use it for singletons, flyweight caches, subclasses of immutable built-ins, and metaclass work. For normal setup use `__init__`.

---

## 4. How does it work?

### Call order

`Thing("box")` -> `Thing.__new__(Thing, "box")` -> if the result is a `Thing`, call `__init__(obj, "box")`.

### Immutable subclass

```python
class Celsius(float):
    def __new__(cls, value):
        if value < -273.15:
            raise ValueError("below absolute zero")
        return super().__new__(cls, value)

print(Celsius(20) + 1)
```

```text
21.0
```

### Cache of instances

```python
class Color:
    _cache = {}
    def __new__(cls, name):
        if name not in cls._cache:
            obj = super().__new__(cls)
            obj.name = name
            cls._cache[name] = obj
        return cls._cache[name]

print(Color("red") is Color("red"), Color("red") is Color("blue"))
```

```text
True False
```

---

## 5. Syntax and rules

```python
def __new__(cls, *args, **kwargs):
    obj = super().__new__(cls)       # or object.__new__(cls)
    return obj
```

---

## 6. Parameters and return values

- `cls`: the class to create.
- `*args, **kwargs`: copied from the class call.
- Return: the new object. If it is not an instance of `cls`, `__init__` is skipped.

---

## 7. My practical examples

### Example 1: Singleton

```python
class Config:
    _inst = None
    def __new__(cls):
        if cls._inst is None:
            cls._inst = super().__new__(cls)
        return cls._inst
print(Config() is Config())
```

```text
True
```

### Example 2: Returning another type

```python
class Odd:
    def __new__(cls): return "a string"
    def __init__(self): print("never runs")
print(Odd())
```

```text
a string
```

### Example 3: Tuple subclass

```python
class Point(tuple):
    def __new__(cls, x, y): return super().__new__(cls, (x, y))
    @property
    def x(self): return self[0]

print(Point(3, 4).x, Point(3, 4))
```

```text
3 (3, 4)
```

### Example 4: Practice

Write `UpperStr(str)` whose `__new__` converts text to upper case.

---

## 8. Common mistakes

### Mistake 1: Forgetting to return the object.

Without `return`, the call gives `None` and `__init__` never runs.

### Mistake 2: Passing arguments to `object.__new__`.

`object.__new__(cls, *args)` raises `TypeError` when both `__new__` and `__init__` are overridden. Pass only `cls`.

### Mistake 3: Singleton `__init__` re-running.

`Config()` calls `__init__` each time, resetting state. Guard it with a flag.

### Mistake 4: Using `__new__` for ordinary setup.

It makes code harder to read. Prefer `__init__`.

---

## 9. Edge cases

### 1. `__new__` is automatically static.

No decorator is needed.

### 2. Pickle and copy bypass `__init__`.

They use `__new__` (via `__reduce__`) and restore state; keep `__new__` argument-free friendly or supply `__getnewargs__`.

### 3. Subclass of a class with a custom `__new__`.

Call `super().__new__(cls, ...)` with the arguments the parent expects.

### 4. Metaclass `__new__` is different.

It creates classes, with `(mcs, name, bases, namespace)` parameters.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Object Creation | Concept |
| __init__() | Runs next |
| Constructors | Both steps |
| Metaprogramming | Metaclass `__new__` |
| Singleton | Common use |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write a singleton and an immutable subclass with `__new__`.
- [ ] I can explain the call order.
