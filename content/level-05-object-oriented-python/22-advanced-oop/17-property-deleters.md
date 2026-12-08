---
title: "Property Deleters"
type: python-concept
level: 5
topic: 22
tags: [property-deleters]
---

## 1. What is it?

**A property deleter is a method, marked with `@name.deleter`, that runs when you write `del obj.name`.**

```python
class Profile:
    def __init__(self, nickname):
        self._nickname = nickname

    @property
    def nickname(self):
        return self._nickname

    @nickname.deleter
    def nickname(self):
        print("clearing nickname")
        self._nickname = None

p = Profile("Rex")
del p.nickname
print(p.nickname)
```

```text
clearing nickname
None
```

---

## 2. Why does it exist?

Deleting an attribute may need clean-up: closing a resource, clearing a cache or resetting a default. A deleter keeps that logic in one place.

---

## 3. When should I use it?

Use it rarely: for resetting cached values, releasing resources tied to the attribute, or enforcing rules (forbid deletion by raising an error).

---

## 4. How does it work?

### Without a deleter

Deleting a property that has no deleter fails:

```python
class NoDel:
    @property
    def x(self): return 1
del NoDel().x
```

```text
AttributeError: property 'x' of 'NoDel' object has no deleter
```

### Resetting a cache

```python
class Data:
    def __init__(self): self._cache = None
    @property
    def values(self):
        if self._cache is None:
            print("loading")
            self._cache = [1, 2, 3]
        return self._cache
    @values.deleter
    def values(self):
        self._cache = None

d = Data()
d.values; d.values
del d.values
d.values
```

```text
loading
loading
```

### Forbidding deletion

```python
class Locked:
    @property
    def id(self): return 7
    @id.deleter
    def id(self):
        raise AttributeError("id cannot be deleted")

try:
    del Locked().id
except AttributeError as e:
    print(e)
```

```text
id cannot be deleted
```

---

## 5. Syntax and rules

```python
@property
def x(self): ...
@x.setter
def x(self, v): ...
@x.deleter
def x(self): ...
```

---

## 6. Parameters and return values

- Only `self`.
- Return value is ignored.

---

## 7. My practical examples

### Example 1: Delete and read again

```python
class Token:
    def __init__(self): self._t = "abc"
    @property
    def value(self): return self._t
    @value.deleter
    def value(self): self._t = ""
t = Token()
del t.value
print(repr(t.value))
```

```text
''
```

### Example 2: Using delattr

```python
t2 = Token()
delattr(t2, "value")
print(repr(t2.value))
```

```text
''
```

### Example 3: Check the three parts

```python
prop = Token.value
print(prop.fget is not None, prop.fset is None, prop.fdel is not None)
```

```text
True True True
```

### Example 4: Practice

Add a deleter to a `Connection` class so `del conn.socket` closes and clears the socket.

---

## 8. Common mistakes

### Mistake 1: Expecting `del` to remove the property.

`del obj.x` calls the deleter; the property stays on the class, so `obj.x` still works afterwards.

### Mistake 2: Forgetting the same name.

`@x.deleter def remove_x(...)` creates a new, separate name.

### Mistake 3: Deleting the stored value but leaving derived data.

If other attributes depend on it, clear them too, or you get stale values.

### Mistake 4: Using deleters instead of explicit methods.

`obj.reset()` is often clearer than relying on `del obj.thing`.

---

## 9. Edge cases

### 1. `fdel` can be inspected.

`Class.prop.fdel` is the function (or `None`).

### 2. `del` on a missing private attribute.

If the deleter does `del self._x` twice, the second call raises `AttributeError`.

### 3. Works with `delattr`.

`delattr(obj, "x")` calls the deleter too.

### 4. Subclass changes.

Use `@Parent.x.deleter` to add a deleter to an inherited property without redefining the others.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Properties | Overview |
| Property Setters | Writing |
| @property | Reading |
| delattr() | Delete by name |
| __delattr__() | Intercept all deletes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write a deleter that cleans up state.
- [ ] I can explain `fget`, `fset`, `fdel`.
