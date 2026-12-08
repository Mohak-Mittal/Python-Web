---
title: "Dynamic Attributes"
type: python-concept
level: 5
topic: 22
tags: [dynamic-attributes]
---

## 1. What is it?

**Dynamic attributes are attributes created, changed or computed at runtime, instead of being written out in the class definition.**

```python
class Box: pass
b = Box()
b.color = "red"            # created after the object exists
setattr(b, "size", 10)     # name chosen at runtime
print(vars(b))
```

```text
{'color': 'red', 'size': 10}
```

---

## 2. Why does it exist?

Some data has unpredictable fields (JSON from an API, config files, database rows). Dynamic attributes let objects adapt to that data without writing a class for every shape.

---

## 3. When should I use it?

Use them for flexible records, wrappers around dictionaries, and proxies. For well-known fields prefer normal attributes or a dataclass, because they are easier to understand and check.

---

## 4. How does it work?

### Three ways to make them

1. Plain assignment after creation (`obj.x = 1`).
2. `setattr(obj, name, value)` with runtime names.
3. **Computed on demand** with `__getattr__` or properties.

### Attribute-style dictionary wrapper

```python
class AttrDict:
    def __init__(self, data):
        self.__dict__.update(data)

cfg = AttrDict({"host": "localhost", "port": 8000})
print(cfg.host, cfg.port)
```

```text
localhost 8000
```

### Computed with `__getattr__`

```python
class Temperature:
    def __init__(self, c): self.c = c
    def __getattr__(self, name):
        if name == "f":
            return self.c * 9 / 5 + 32
        if name == "k":
            return self.c + 273.15
        raise AttributeError(name)

t = Temperature(100)
print(t.f, t.k)
```

```text
212.0 373.15
```

`__getattr__` is called only when normal lookup fails, so `t.c` stays fast.

### Using `types.SimpleNamespace`

```python
from types import SimpleNamespace
ns = SimpleNamespace(a=1, b=2)
ns.c = 3
print(ns)
```

```text
namespace(a=1, b=2, c=3)
```

---

## 5. Syntax and rules

```python
obj.new_name = value
setattr(obj, "new_name", value)
def __getattr__(self, name): ...     # fallback for missing names
from types import SimpleNamespace
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Nested JSON as attributes

```python
class Node:
    def __init__(self, data):
        for k, v in data.items():
            setattr(self, k, Node(v) if isinstance(v, dict) else v)

n = Node({"user": {"name": "Asha", "age": 30}, "active": True})
print(n.user.name, n.active)
```

```text
Asha True
```

### Example 2: Missing attribute from __getattr__

```python
Temperature(0).x
```

```text
AttributeError: x
```

### Example 3: SimpleNamespace as a quick record

```python
p = SimpleNamespace(x=1, y=2)
print(p.x + p.y, vars(p))
```

```text
3 {'x': 1, 'y': 2}
```

### Example 4: Practice

Build a `Settings` class that returns `None` for any missing setting using `__getattr__`, but still raises for names starting with an underscore.

---

## 8. Common mistakes

### Mistake 1: Typos create new attributes silently.

`obj.colour = "red"` happily creates a second attribute next to `color`. Use `__slots__` or dataclasses when names are known.

### Mistake 2: Forgetting to raise `AttributeError` in `__getattr__`.

If `__getattr__` returns `None` for everything, `hasattr` is always true and tools such as `copy` and `pickle` behave strangely.

### Mistake 3: Using dynamic attributes for everything.

Code with no fixed fields is hard to read and type-check. Make the common fields normal attributes.

### Mistake 4: Recursing in `__getattr__`.

Accessing `self._data` inside `__getattr__` before `_data` exists calls `__getattr__` again, forever. Set required attributes in `__init__` first or use `self.__dict__`.

---

## 9. Edge cases

### 1. Keys that are not identifiers.

A key like `"first name"` becomes an attribute you can only reach with `getattr`.

### 2. Names that clash with methods.

A dictionary key called `update` would replace a method of the same name on the wrapper.

### 3. `__slots__` blocks them.

Classes with `__slots__` refuse unknown names unless `__dict__` is among the slots.

### 4. Pickle and copy call `__getattr__`.

They look for special names like `__getstate__`; your fallback must raise `AttributeError` for those.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| setattr() | Create by name |
| __getattr__() | Fallback lookup |
| __dict__ | Storage |
| __slots__ | Restrict names |
| Dataclasses | Fixed fields |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create attributes from data and compute others on demand.
- [ ] I can avoid the `__getattr__` recursion trap.
