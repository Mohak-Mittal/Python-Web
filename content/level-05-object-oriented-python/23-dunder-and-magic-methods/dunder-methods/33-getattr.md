---
title: "__getattr__()"
type: python-method
level: 5
topic: 23
tags: [getattr]
---

## 1. What is it?

**`__getattr__(self, name)` is called only when normal attribute lookup fails. It lets you supply values for missing attributes.**

```python
class Settings:
    def __init__(self): self.theme = "dark"
    def __getattr__(self, name):
        return f"<no {name}>"

s = Settings()
print(s.theme, s.language)
```

```text
dark <no language>
```

`s.theme` is found normally, so `__getattr__` runs only for `language`.

---

## 2. Why does it exist?

It enables lazy values, forwarding to another object (proxies), computed attributes, and friendly defaults.

---

## 3. When should I use it?

Use it for proxies, wrappers, dynamic records and lazy loading. If you know the names, a property is clearer.

---

## 4. How does it work?

### When it runs

1. Python tries the normal lookup (instance dict, class, parents, descriptors).
2. If that raises `AttributeError`, it calls `__getattr__(name)`.

### Proxy

```python
class Proxy:
    def __init__(self, target): self._target = target
    def __getattr__(self, name):
        return getattr(self._target, name)

p = Proxy([3, 1, 2])
p.sort()
print(p._target)
```

```text
[1, 2, 3]
```

### Always raise `AttributeError` for unknown names

```python
class Strict:
    def __getattr__(self, name):
        if name.startswith("get_"):
            return lambda: name[4:]
        raise AttributeError(f"{type(self).__name__!r} has no attribute {name!r}")

s = Strict()
print(s.get_color())
print(hasattr(s, "other"))
```

```text
color
False
```

### Avoid infinite recursion

Inside `__getattr__`, never read an attribute that may not exist yet:

```python
class Safe:
    def __init__(self): self._data = {"a": 1}
    def __getattr__(self, name):
        if name == "_data":
            raise AttributeError(name)
        try:
            return self._data[name]
        except KeyError:
            raise AttributeError(name)

print(Safe().a)
```

```text
1
```

---

## 5. Syntax and rules

```python
def __getattr__(self, name):
    ...                       # return a value or raise AttributeError
```

---

## 6. Parameters and return values

- `name`: the missing attribute name (a string).
- Returns the value or raises `AttributeError`.

---

## 7. My practical examples

### Example 1: Lazy computed attribute

```python
class Lazy:
    def __getattr__(self, name):
        if name == "data":
            print("loading")
            self.data = [1, 2, 3]
            return self.data
        raise AttributeError(name)

l = Lazy()
print(l.data, l.data)
```

```text
loading
[1, 2, 3] [1, 2, 3]
```

### Example 2: Missing name error

```python
Lazy().other
```

```text
AttributeError: other
```

### Example 3: Special methods are not forwarded

```python
len(Proxy([1, 2]))
```

```text
TypeError: object of type 'Proxy' has no len()
```

### Example 4: Practice

Create `AttrDict` over a dict where `d.key` reads values and raises `AttributeError` for missing keys.

---

## 8. Common mistakes

### Mistake 1: Returning `None` for every name.

`hasattr`, `copy` and `pickle` then misbehave because every name seems to exist. Raise `AttributeError` for names you do not handle.

### Mistake 2: Recursing forever.

Using `self._target` inside `__getattr__` before `_target` is set calls `__getattr__` again. Guard or set attributes first.

### Mistake 3: Expecting it to run for existing attributes.

Use `__getattribute__` to intercept all access.

### Mistake 4: Forgetting special methods.

Implicit operations (`len`, `+`, `[]`) ignore `__getattr__`.

---

## 9. Edge cases

### 1. Pickle and copy probe names.

They ask for `__getstate__`, `__deepcopy__`, etc. Your fallback must raise `AttributeError` for dunder names.

### 2. Properties raising `AttributeError`.

If a property raises it internally, Python falls back to `__getattr__`, hiding the real error.

### 3. Module-level `__getattr__` (3.7+).

A module can define `__getattr__` for lazy imports and deprecation warnings.

### 4. Cost.

It runs only on failure, so normal attribute access stays fast.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __getattribute__() | Every access |
| Attribute Lookup | Order |
| Dynamic Attributes | Use cases |
| Special Method Lookup | Not forwarded |
| getattr() | Built-in |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write a proxy using `__getattr__`.
- [ ] I can avoid the recursion trap.
