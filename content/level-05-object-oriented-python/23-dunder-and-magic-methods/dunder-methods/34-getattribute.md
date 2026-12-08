---
title: "__getattribute__()"
type: python-method
level: 5
topic: 23
tags: [getattribute]
---

## 1. What is it?

**`__getattribute__(self, name)` is called for **every** attribute read on an object. The normal lookup algorithm lives here (in `object.__getattribute__`); if it raises `AttributeError`, Python then tries `__getattr__`.**

```python
class Logged:
    def __init__(self): self.x = 1
    def __getattribute__(self, name):
        print("reading", name)
        return super().__getattribute__(name)

print(Logged().x)
```

```text
reading x
1
```

---

## 2. Why does it exist?

It is the single place to intercept all attribute reads: logging, access control, lazy loading of any name, security checks.

---

## 3. When should I use it?

Use it rarely, for logging, debugging proxies and strict access rules. For missing names only, use `__getattr__`.

---

## 4. How does it work?

### Order

`obj.name` -> `type(obj).__getattribute__(obj, name)`. If it raises `AttributeError` and `__getattr__` exists, that is called next.

### Avoid infinite recursion

Never write `self.name` inside `__getattribute__` for ordinary names. Use `super().__getattribute__(name)` or `object.__getattribute__(self, name)`.

```python
class Broken:
    def __getattribute__(self, name):
        return self.other      # calls __getattribute__ again

try:
    Broken().x
except RecursionError:
    print("RecursionError")
```

```text
RecursionError
```

### Access rules

```python
class Guarded:
    def __init__(self): self._secret = 42; self.public = 1
    def __getattribute__(self, name):
        if name.startswith("_") and not name.startswith("__"):
            raise AttributeError(f"{name} is private")
        return super().__getattribute__(name)

g = Guarded()
print(g.public)
print(hasattr(g, "_secret"))
```

```text
1
False
```

### Special methods not affected

Implicit syntax (`len(obj)`) bypasses `__getattribute__`.

---

## 5. Syntax and rules

```python
def __getattribute__(self, name):
    return super().__getattribute__(name)
```

---

## 6. Parameters and return values

- `name`: attribute name; returns the value or raises `AttributeError`.

---

## 7. My practical examples

### Example 1: Counting reads

```python
class Counted:
    reads = 0
    def __init__(self): self.v = 1
    def __getattribute__(self, name):
        if name != "reads":
            type(self).reads += 1
        return super().__getattribute__(name)

c = Counted()
c.v; c.v
print(Counted.reads)
```

```text
2
```

### Example 2: Fallback to __getattr__

```python
class Fallback:
    def __getattribute__(self, name):
        raise AttributeError(name)
    def __getattr__(self, name):
        return f"fallback:{name}"
print(Fallback().anything)
```

```text
fallback:anything
```

### Example 3: Methods are attributes too

```python
class Trace:
    def go(self): return "go"
    def __getattribute__(self, name):
        if not name.startswith("__"):
            print("access:", name)
        return super().__getattribute__(name)
print(Trace().go())
```

```text
access: go
go
```

### Example 4: Practice

Create a read-only wrapper that raises `AttributeError` for names listed in a hidden set.

---

## 8. Common mistakes

### Mistake 1: Using `self.attr` inside it.

That re-enters `__getattribute__` and recurses forever. Use `super().__getattribute__`.

### Mistake 2: Returning wrong objects for methods.

Methods are looked up through it, so returning a value for `go` breaks `obj.go()`.

### Mistake 3: Confusing with `__getattr__`.

`__getattribute__` runs for every read; `__getattr__` only for failures.

### Mistake 4: Slowing everything down.

It is called on every access, so heavy logic here makes the whole class slow.

---

## 9. Edge cases

### 1. `__dict__` access goes through it too.

Reading `self.__dict__` inside triggers recursion unless you use `object.__getattribute__`.

### 2. `super()` needs `__class__`.

Inside `__getattribute__`, zero-argument `super()` works but costs a lookup.

### 3. `dir()` is separate.

It uses `__dir__`, not `__getattribute__`.

### 4. Class attribute access.

`Class.name` uses the metaclass's `__getattribute__`, not the instance one.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __getattr__() | Fallback |
| __setattr__() | Writes |
| Attribute Lookup | Algorithm |
| Properties | Per-attribute alternative |
| Special Method Lookup | Bypass |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can intercept every read without recursion.
- [ ] I can explain how it relates to `__getattr__`.
