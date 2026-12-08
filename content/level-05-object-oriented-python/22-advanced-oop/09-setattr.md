---
title: "setattr()"
type: python-function
level: 5
topic: 22
tags: [setattr]
---

## 1. What is it?

**`setattr(obj, "name", value)` sets an attribute whose name is stored in a string. It is the same as `obj.name = value`.**

```python
class Item: pass
i = Item()
setattr(i, "price", 99)
print(i.price)
```

```text
99
```

---

## 2. Why does it exist?

Lets you create or update attributes from data: reading a config, loading a row from a database, or applying a patch dictionary.

---

## 3. When should I use it?

Use it when attribute names are not known until runtime. For fixed names, use the dot.

---

## 4. How does it work?

### Same as assignment

It follows the normal rules: properties, setters and `__setattr__` all run.

```python
class Temp:
    @property
    def c(self): return self._c
    @c.setter
    def c(self, v):
        if v < -273.15: raise ValueError("too cold")
        self._c = v

t = Temp()
setattr(t, "c", 20)
print(t.c)
```

```text
20
```

### Bulk update

```python
class Settings:
    def update(self, **kw):
        for k, v in kw.items():
            setattr(self, k, v)

s = Settings()
s.update(theme="dark", size=12)
print(vars(s))
```

```text
{'theme': 'dark', 'size': 12}
```

### On classes

`setattr(Class, "method", func)` adds a method to every object (see Dynamic Methods).

---

## 5. Syntax and rules

```python
setattr(obj, name, value)       # returns None
```

---

## 6. Parameters and return values

- `obj`: the object, class or module.
- `name`: a string (should be a valid identifier to be reachable with dots).
- `value`: any object.
- Returns `None`.

---

## 7. My practical examples

### Example 1: Create from a dict

```python
data = {"title": "Dune", "pages": 412}
book = Item()
for key, value in data.items():
    setattr(book, key, value)
print(vars(book))
```

```text
{'title': 'Dune', 'pages': 412}
```

### Example 2: Validation still runs

```python
setattr(t, "c", -500)
```

```text
ValueError: too cold
```

### Example 3: Immutable types refuse

```python
setattr(5, "x", 1)
```

```text
AttributeError: 'int' object has no attribute 'x'
```

### Example 4: Practice

Write `apply_patch(obj, patch)` that sets only the keys that already exist as attributes.

---

## 8. Common mistakes

### Mistake 1: Using odd names.

`setattr(o, 'my name', 1)` works but you can only read it back with `getattr`, not with dots.

### Mistake 2: Trusting external data blindly.

Setting names from user input can overwrite methods or internals (`__class__`). Whitelist the allowed names.

### Mistake 3: Using it for fixed names.

`setattr(o, 'x', 1)` is slower and harder to read than `o.x = 1`.

### Mistake 4: Expecting a return value.

`setattr` returns `None`. Use `getattr` afterwards to read the value.

---

## 9. Edge cases

### 1. Triggers `__setattr__`.

If your class defines it, it is called for every `setattr`.

### 2. Blocked by `__slots__`.

Names not in `__slots__` raise `AttributeError`.

### 3. Frozen dataclasses refuse.

They raise `FrozenInstanceError`; use `object.__setattr__` only in controlled places such as `__post_init__`.

### 4. Class vs instance.

`setattr(Class, ...)` changes every object that does not shadow the name.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| getattr() | Read |
| delattr() | Delete |
| hasattr() | Check |
| Properties | Run on set |
| __setattr__() | Intercept all sets |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can fill an object from a dictionary.
- [ ] I can explain how setters and `__setattr__` interact with it.
