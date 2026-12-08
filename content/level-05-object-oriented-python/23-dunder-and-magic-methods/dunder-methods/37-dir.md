---
title: "__dir__()"
type: python-method
level: 5
topic: 23
tags: [dir]
---

## 1. What is it?

**`__dir__(self)` controls what the built-in `dir(obj)` returns: the list of names shown for the object.**

```python
class Plugin:
    def __init__(self): self.name = "demo"
    def __dir__(self):
        return ["name", "run", "stop"]

print(dir(Plugin()))
```

```text
['name', 'run', 'stop']
```

---

## 2. Why does it exist?

`dir()` powers tab-completion and exploration. Objects with dynamic attributes (made with `__getattr__`) should list them so tools can find them.

---

## 3. When should I use it?

Define it when you create attributes dynamically or want to hide internals from `dir()`.

---

## 4. How does it work?

### Default `dir`

`object.__dir__` collects names from the instance `__dict__`, the class and its parents. `dir()` then sorts them.

### Returning the list

`__dir__` returns any iterable of strings; `dir()` converts it to a sorted list.

### With dynamic attributes

```python
class Record:
    def __init__(self, data): self._data = data
    def __getattr__(self, name):
        try: return self._data[name]
        except KeyError: raise AttributeError(name)
    def __dir__(self):
        return list(super().__dir__()) + list(self._data)

r = Record({"title": "Dune", "year": 1965})
names = dir(r)
print("title" in names, "year" in names)
```

```text
True True
```

### `dir()` is for people

It does not change lookup rules and does not guarantee that every name returned works.

---

## 5. Syntax and rules

```python
def __dir__(self):
    return sorted(set(super().__dir__()) | {"extra"})
```

---

## 6. Parameters and return values

- Only `self`; returns an iterable of attribute names (strings).

---

## 7. My practical examples

### Example 1: Without a custom __dir__

```python
class Basic:
    x = 1
    def m(self): pass
print([n for n in dir(Basic()) if not n.startswith("_")])
```

```text
['m', 'x']
```

### Example 2: Result is sorted

```python
class Unordered:
    def __dir__(self): return ["b", "a", "c"]
print(dir(Unordered()))
```

```text
['a', 'b', 'c']
```

### Example 3: Without dunders

```python
print([n for n in dir(Record({})) if not n.startswith("_")])
```

```text
[]
```

### Example 4: Practice

Create `Namespace` that forwards to an inner dict and lists the dict's keys in `dir()`.

---

## 8. Common mistakes

### Mistake 1: Returning non-strings.

`dir()` raises `TypeError` if the items are not strings.

### Mistake 2: Forgetting `super().__dir__()`.

Your custom list then loses inherited names and methods.

### Mistake 3: Listing names that do not exist.

Tab completion will suggest names that raise `AttributeError`.

### Mistake 4: Using `__dir__` to hide attributes for security.

Hidden names still work; it only changes what is listed.

---

## 9. Edge cases

### 1. Module `__dir__` (3.7+).

Modules can define `__dir__` too.

### 2. `vars()` is different.

`vars(obj)` shows `__dict__` and ignores `__dir__`.

### 3. `dir()` without arguments.

Lists names in the current scope.

### 4. Sorting.

`dir()` sorts the result; `__dir__` itself may return any order.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __getattr__() | Dynamic names |
| __dict__ | Actual storage |
| Attribute Lookup | Real rules |
| inspect | Introspection |
| Dynamic Attributes | Use case |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can customise `dir()` for dynamic attributes.
- [ ] I can explain `dir()` vs `vars()`.
