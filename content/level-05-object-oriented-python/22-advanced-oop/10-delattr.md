---
title: "delattr()"
type: python-function
level: 5
topic: 22
tags: [delattr]
---

## 1. What is it?

**`delattr(obj, "name")` deletes an attribute by its string name. It is the same as `del obj.name`.**

```python
class Temp: pass
t = Temp()
t.cache = [1, 2, 3]
delattr(t, "cache")
print(hasattr(t, "cache"))
```

```text
False
```

---

## 2. Why does it exist?

Sometimes attributes are created temporarily (caches, flags) or selected by name from data. `delattr` removes them dynamically.

---

## 3. When should I use it?

Use it for cleaning caches, resetting lazy values, or removing dynamic attributes. Use `del obj.name` when the name is fixed.

---

## 4. How does it work?

### Same rules as `del`

Properties with a deleter, `__delattr__`, and descriptors all take part.

```python
class Lazy:
    @property
    def data(self):
        if "_data" not in self.__dict__:
            print("computing")
            self._data = [1, 2]
        return self._data

l = Lazy()
l.data; l.data
delattr(l, "_data")
l.data
```

```text
computing
computing
```

### Missing names fail

```python
delattr(t, "nothing")
```

```text
AttributeError: 'Temp' object has no attribute 'nothing'
```

### Only the instance is changed

```python
class C:
    x = "class"
c = C()
c.x = "instance"
delattr(c, "x")
print(c.x)
```

```text
class
```

After deleting the instance value the class value shows again.

---

## 5. Syntax and rules

```python
delattr(obj, name)           # returns None, raises AttributeError if missing
```

---

## 6. Parameters and return values

- `obj`: object, class or module.
- `name`: string.
- Returns `None`.

---

## 7. My practical examples

### Example 1: Reset a cache safely

```python
def reset(obj, name):
    if hasattr(obj, name):
        delattr(obj, name)

o = Temp()
reset(o, "cache")
o.cache = 1
reset(o, "cache")
print(vars(o))
```

```text
{}
```

### Example 2: Cannot delete a class attribute through an object

```python
c2 = C()
delattr(c2, "x")
```

```text
AttributeError: 'C' object has no attribute 'x'
```

### Example 3: Delete from a class

```python
delattr(C, "x")
print(hasattr(C, "x"))
```

```text
False
```

### Example 4: Practice

Add a `reset()` method to a class with several cached values by looping over their names with `delattr`.

---

## 8. Common mistakes

### Mistake 1: Deleting something that is not there.

Missing names raise `AttributeError`. Check with `hasattr` or use `try/except`.

### Mistake 2: Trying to delete a class attribute through an instance.

`del obj.x` removes only the instance's own value. If none exists you get `AttributeError`; the class value stays.

### Mistake 3: Deleting methods by accident.

`delattr(Class, "method")` breaks every object. Guard dynamic names.

### Mistake 4: Forgetting a property has no deleter.

Deleting a property without a deleter raises `AttributeError: property has no deleter`.

---

## 9. Edge cases

### 1. `__delattr__` can intercept it.

Frozen dataclasses and read-only classes use this to block deletion.

### 2. `__slots__` entries can be deleted.

Deleting a slot makes it empty again; reading it raises `AttributeError`.

### 3. Order of `__dict__` keys.

Deleting and re-adding moves the key to the end.

### 4. Not the same as `del name`.

`del x` removes a variable name, `del obj.x` removes an attribute.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| getattr() | Read |
| setattr() | Write |
| hasattr() | Check |
| Property Deleters | Custom deletion |
| __delattr__() | Intercept |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can remove attributes dynamically and safely.
- [ ] I can explain how instance and class values interact on delete.
