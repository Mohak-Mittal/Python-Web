---
title: "__delattr__()"
type: python-method
level: 5
topic: 23
tags: [delattr]
---

## 1. What is it?

**`__delattr__(self, name)` is called when you delete an attribute: `del obj.name`.**

```python
class Tracked:
    def __delattr__(self, name):
        print("deleting", name)
        super().__delattr__(name)

t = Tracked()
t.x = 1
del t.x
print(hasattr(t, "x"))
```

```text
deleting x
False
```

---

## 2. Why does it exist?

Lets you block, log or react to attribute removal (cleanup, protected fields, read-only objects).

---

## 3. When should I use it?

Use it with `__setattr__` for classes that control their own state: frozen objects, audit logs, resources.

---

## 4. How does it work?

### Block deletion

```python
class Protected:
    def __init__(self): self.id = 7
    def __delattr__(self, name):
        if name == "id":
            raise AttributeError("id cannot be deleted")
        super().__delattr__(name)

p = Protected()
p.temp = 1
del p.temp
print(vars(p))
```

```text
{'id': 7}
```

```python
del p.id
```

```text
AttributeError: id cannot be deleted
```

### Related calls

`delattr(obj, "x")` calls it too.

### Cleanup on delete

```python
class Conn:
    def __init__(self): self.socket = "open"
    def __delattr__(self, name):
        if name == "socket":
            print("closing socket")
        super().__delattr__(name)

c = Conn()
del c.socket
```

```text
closing socket
```

---

## 5. Syntax and rules

```python
def __delattr__(self, name):
    super().__delattr__(name)
```

---

## 6. Parameters and return values

- `name`: attribute to delete. Returns nothing.

---

## 7. My practical examples

### Example 1: Missing attribute

```python
del p.nothing
```

```text
AttributeError: 'Protected' object has no attribute 'nothing'
```

### Example 2: Frozen class blocks both

```python
class Frozen:
    def __setattr__(self, n, v): raise AttributeError("frozen")
    def __delattr__(self, n): raise AttributeError("frozen")
f = Frozen()
try:
    del f.x
except AttributeError as e:
    print(e)
```

```text
frozen
```

### Example 3: delattr built-in

```python
c2 = Conn()
delattr(c2, "socket")
```

```text
closing socket
```

### Example 4: Practice

Create a class that records every deleted attribute name in a list.

---

## 8. Common mistakes

### Mistake 1: Using `del self.name` inside it.

That recurses. Use `super().__delattr__(name)`.

### Mistake 2: Forgetting the actual delete.

If you only log and return, the attribute remains.

### Mistake 3: Blocking deletion without blocking `__setattr__`.

Users can still overwrite values. Decide the whole policy.

### Mistake 4: Ignoring properties.

A property without a deleter raises `AttributeError`; `super().__delattr__` handles it properly.

---

## 9. Edge cases

### 1. `del obj.__dict__['x']` bypasses it.

Direct dictionary edits skip the hook.

### 2. Class attribute deletion.

`del Class.attr` uses the metaclass's `__delattr__`.

### 3. Slots.

Deleting a slot attribute makes it empty again.

### 4. Missing names.

`object.__delattr__` raises `AttributeError` for names that do not exist.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __setattr__() | Writes |
| __getattribute__() | Reads |
| delattr() | Built-in |
| Property Deleters | Per-attribute |
| Encapsulation | Why guard |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can block or log attribute deletion.
- [ ] I can combine `__setattr__` and `__delattr__` for a frozen class.
