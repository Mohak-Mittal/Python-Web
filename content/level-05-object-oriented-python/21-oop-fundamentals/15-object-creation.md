---
title: "Object Creation"
type: python-concept
level: 5
topic: 21
tags: [object-creation]
---

## 1. What is it?

**Object creation is the first step of making an instance: allocating a new, empty object. In Python it is done by `__new__`.**

```python
class Thing:
    def __new__(cls):
        print("creating")
        return super().__new__(cls)
    def __init__(self):
        print("initialising")

t = Thing()
```

```text
creating
initialising
```

Creation produces the object; initialization then fills it with data.

---

## 2. Why does it exist?

Python separates *making* from *setting up* so you can control each. Most of the time the default creation is fine, but customising it unlocks singletons, caches, and subclasses of immutable types such as `int` and `str`.

---

## 3. When should I use it?

Override `__new__` only when you must control *which* object is returned or when subclassing immutable built-ins. For everything else, use `__init__`.

---

## 4. How does it work?

### What `Thing()` does

```text
Thing()  ->  type.__call__(Thing)
          ->  obj = Thing.__new__(Thing)
          ->  if isinstance(obj, Thing): obj.__init__()
          ->  return obj
```

### Singleton example

```python
class Singleton:
    _instance = None
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

print(Singleton() is Singleton())
```

```text
True
```

### Immutable subclass

Immutable objects are finished at creation, so `__init__` is too late:

```python
class Positive(int):
    def __new__(cls, value):
        return super().__new__(cls, abs(value))

print(Positive(-7))
```

```text
7
```

---

## 5. Syntax and rules

```python
class C:
    def __new__(cls, *args, **kwargs):
        obj = super().__new__(cls)
        return obj
```

- `__new__` is implicitly a static method; its first parameter is the class.
- It must **return** an object.
- It receives the same arguments as `__init__`.

---

## 6. Parameters and return values

- `cls`: the class being created.
- `*args, **kwargs`: the arguments passed in the class call.
- Returns: the new object (normally `super().__new__(cls)`).

---

## 7. My practical examples

### Example 1: Seeing both steps

```python
class Both:
    def __new__(cls, x):
        print("new", x)
        return super().__new__(cls)
    def __init__(self, x):
        print("init", x)
        self.x = x

b = Both(5)
print(b.x)
```

```text
new 5
init 5
5
```

### Example 2: __new__ returning another type

```python
class Weird:
    def __new__(cls):
        return 42
    def __init__(self):
        print("never printed")

print(Weird())
```

```text
42
```

### Example 3: Tuple subclass

```python
class Pair(tuple):
    def __new__(cls, a, b):
        return super().__new__(cls, (a, b))

p = Pair(1, 2)
print(p, p[0])
```

```text
(1, 2) 1
```

### Example 4: Practice

Create a class that keeps only one instance per name (a dictionary cache inside `__new__`).

---

## 8. Common mistakes

### Mistake 1: Forgetting to return the object from `__new__`.

If `__new__` returns `None`, the call gives you `None` and `__init__` never runs. Always `return super().__new__(cls)`.

### Mistake 2: Passing extra arguments to `object.__new__`.

`super().__new__(cls, *args)` raises `TypeError` when `__new__` is overridden and `__init__` handles the data. Call `super().__new__(cls)` with only `cls`.

### Mistake 3: Setting up state in `__new__` that `__init__` overwrites.

Singletons re-run `__init__` on every call. Put one-time setup guarded by a flag, otherwise your data resets each time.

### Mistake 4: Using `__new__` when `__init__` is enough.

Overriding `__new__` makes classes harder to understand. Choose it only for a real need.

---

## 9. Edge cases

### 1. `__init__` is skipped if `__new__` returns a foreign object.

As the `Weird` example shows, `__init__` runs only if the result is an instance of the class.

### 2. `__new__` is a static method.

Python special-cases it, so you do not write `@staticmethod`.

### 3. `__new__` runs before any attributes exist.

You cannot use `self.x` there; you can only configure the new object via a variable.

### 4. Pickling and copying may call `__new__` without `__init__`.

`copy` and `pickle` create objects using `__new__` and then restore state, so class design should not rely on `__init__` always running.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __new__() | The method itself |
| Object Initialization | Next step |
| Constructors | Both steps together |
| Singleton pattern | Common use |
| Immutable types | Need `__new__` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can describe the creation steps in order.
- [ ] I can write a small singleton using `__new__`.
