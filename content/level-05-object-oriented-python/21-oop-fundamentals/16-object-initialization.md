---
title: "Object Initialization"
type: python-concept
level: 5
topic: 21
tags: [object-initialization]
---

## 1. What is it?

**Object initialization is the second step of making an instance: setting the starting values of an object that already exists. In Python it is done by `__init__`.**

```python
class Player:
    def __init__(self, name):
        self.name = name
        self.health = 100
        self.items = []

p = Player("Asha")
print(vars(p))
```

```text
{'name': 'Asha', 'health': 100, 'items': []}
```

By the time `__init__` runs, the empty object has already been created by `__new__`. `__init__` only fills it in.

---

## 2. Why does it exist?

An object that is created but never initialised may be missing attributes that the rest of the code needs. Initialization guarantees a consistent starting state, so every method can trust that required attributes exist.

---

## 3. When should I use it?

Initialise every attribute your methods use, even if the starting value is just `None`, `0` or an empty list. Do the initialization in `__init__` and keep it quick and predictable.

---

## 4. How does it work?

### Good habits

1. Set **all** attributes in `__init__` so the shape of the object is visible in one place.
2. Validate input early and raise `ValueError` or `TypeError` for bad values.
3. Copy mutable arguments if you do not want outside changes to affect you.
4. In subclasses, call `super().__init__()` first so the parent's attributes exist.

```python
class Order:
    def __init__(self, items):
        if not items:
            raise ValueError("order needs at least one item")
        self.items = list(items)       # own copy
        self.paid = False

data = ["pen", "ink"]
o = Order(data)
data.append("paper")
print(o.items)
```

```text
['pen', 'ink']
```

### Lazy initialization

Sometimes a value is expensive, so you set it to `None` and fill it on first use:

```python
class Report:
    def __init__(self):
        self._data = None
    @property
    def data(self):
        if self._data is None:
            print("loading...")
            self._data = [1, 2, 3]
        return self._data

r = Report()
print(r.data)
print(r.data)
```

```text
loading...
[1, 2, 3]
[1, 2, 3]
```

---

## 5. Syntax and rules

```python
class C:
    def __init__(self, a, b=None):
        self.a = a
        self.b = b if b is not None else []
        self._cache = None
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Defaults for every attribute

```python
class Task:
    def __init__(self, title, done=False):
        self.title = title
        self.done = done
        self.tags = []

t = Task("Write notes")
print(vars(t))
```

```text
{'title': 'Write notes', 'done': False, 'tags': []}
```

### Example 2: Subclass initialization

```python
class Base:
    def __init__(self, name):
        self.name = name

class Child(Base):
    def __init__(self, name, level):
        super().__init__(name)
        self.level = level

print(vars(Child("x", 2)))
```

```text
{'name': 'x', 'level': 2}
```

### Example 3: Initialization failure

```python
Order([])
```

```text
ValueError: order needs at least one item
```

### Example 4: Practice

Create a `Library` class with an empty list of books and an optional starting list that is copied, not shared.

---

## 8. Common mistakes

### Mistake 1: Leaving attributes undefined until later.

If `self.total` is only created in `calculate()`, calling `report()` first raises `AttributeError`. Give every attribute a starting value in `__init__`.

### Mistake 2: Sharing a mutable argument.

`self.items = items` keeps the caller's list. If they change it, your object changes. Store `list(items)` to protect your state.

### Mistake 3: Skipping `super().__init__()`.

The parent never sets its attributes. Errors appear far from the cause, usually as `AttributeError`.

### Mistake 4: Putting slow or risky work in `__init__`.

Network calls and file reads in `__init__` make objects costly and tests hard. Prefer lazy loading or a separate `load()` method.

---

## 9. Edge cases

### 1. `__init__` may run on an object you did not expect.

If a subclass overrides `__init__` without calling the parent, only the subclass's setup happens.

### 2. Copy and pickle do not call `__init__`.

`copy.copy` and `pickle` restore state directly, so `__init__` side effects (like registering the object) will not repeat.

### 3. Calling `__init__` twice resets the object.

`obj.__init__(...)` is allowed and overwrites the attributes. It is not harmful but is rarely a good design.

### 4. Attribute order is the order of assignment.

`vars(obj)` lists attributes in the order they were first set, which matters for readable `repr` output.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __init__() | The method |
| Object Creation | Step 1 |
| Constructors | Both steps |
| Properties | Lazy or computed values |
| Dataclasses | Auto-generated initializers |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can initialise objects safely, including copying mutable inputs.
- [ ] I can explain when lazy initialization is useful.
