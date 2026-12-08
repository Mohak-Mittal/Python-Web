---
title: "__dict__"
type: python-concept
level: 5
topic: 22
tags: [dict]
---

## 1. What is it?

**`__dict__` is the dictionary where an object (or class) stores its writable attributes. For an instance it holds that object's own attributes.**

```python
class User:
    role = "guest"
    def __init__(self, name):
        self.name = name

u = User("Asha")
print(u.__dict__)
print(vars(u) is u.__dict__)
```

```text
{'name': 'Asha'}
True
```

---

## 2. Why does it exist?

It shows exactly what is stored on an object and allows dynamic tasks: serialising, debugging, copying state, and building objects from dictionaries.

---

## 3. When should I use it?

Use `vars(obj)` or `obj.__dict__` for inspection, debugging and simple serialisation. Avoid writing to it directly in normal code; use `setattr`.

---

## 4. How does it work?

### Instance vs class dict

```python
print("role" in u.__dict__, "role" in User.__dict__)
print(type(User.__dict__).__name__)
```

```text
False True
mappingproxy
```

The class `__dict__` is a **mappingproxy**, a read-only view. Use `setattr(Class, ...)` to change a class.

### Reading and writing

```python
u.__dict__["age"] = 30
print(u.age)
u.__dict__.update({"city": "Delhi"})
print(vars(u))
```

```text
30
{'name': 'Asha', 'age': 30, 'city': 'Delhi'}
```

### Dict-based copy of state

```python
class Point:
    def __init__(self, x, y): self.x, self.y = x, y
p = Point(1, 2)
q = Point.__new__(Point)
q.__dict__.update(p.__dict__)
print(q.x, q.y)
```

```text
1 2
```

### Objects without `__dict__`

```python
class Slotted:
    __slots__ = ("a",)
s = Slotted()
print(hasattr(s, "__dict__"), hasattr(5, "__dict__"))
```

```text
False False
```

---

## 5. Syntax and rules

```python
obj.__dict__            # dict of instance attributes
vars(obj)               # same thing, cleaner
Class.__dict__          # mappingproxy of class attributes
dir(obj)                # all names, including inherited
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: List attributes

```python
for k, v in vars(u).items():
    print(k, "=", v)
```

```text
name = Asha
age = 30
city = Delhi
```

### Example 2: Set attributes from a dict

```python
class Record:
    def __init__(self, **fields):
        self.__dict__.update(fields)
r = Record(id=1, title="Note")
print(r.id, r.title)
```

```text
1 Note
```

### Example 3: Class dict is read-only

```python
User.__dict__["role"] = "admin"
```

```text
TypeError: 'mappingproxy' object does not support item assignment
```

### Example 4: Practice

Write `to_dict(obj)` that returns a copy of an object's attributes and `from_dict(cls, d)` that rebuilds it.

---

## 8. Common mistakes

### Mistake 1: Writing to the class `__dict__`.

It is a read-only mappingproxy. Use `setattr(Class, name, value)` or normal assignment.

### Mistake 2: Confusing `__dict__` with `dir()`.

`__dict__` has only the object's own writable attributes; `dir()` lists inherited names and methods as well.

### Mistake 3: Putting non-string keys in `__dict__`.

Normal attribute access needs string names. Odd keys work in the dict but are unreachable with dots.

### Mistake 4: Expecting every object to have one.

Built-ins and `__slots__` objects have no `__dict__`; `vars(5)` raises `TypeError`.

---

## 9. Edge cases

### 1. `__dict__` bypasses properties.

Writing `obj.__dict__['x']` skips setters and validation.

### 2. Insertion order is kept.

Attributes appear in the order they were first set.

### 3. `vars()` without argument.

It returns the local namespace like `locals()`.

### 4. Shared-key dictionaries.

CPython stores instance dictionaries compactly when objects of one class set the same names in the same order, so keep your `__init__` consistent.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Attributes | What is stored |
| Attribute Lookup | Where Python searches |
| __slots__ | No dict |
| setattr() | Safer writing |
| Serialization | Dict-based saving |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can inspect and update an object's attributes through `vars()`.
- [ ] I can explain why `__dict__` bypasses properties.
