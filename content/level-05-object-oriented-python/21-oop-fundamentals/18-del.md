---
title: "__del__()"
type: python-method
level: 5
topic: 21
tags: [del]
---

## 1. What is it?

**`__del__` is a finaliser: a special method Python may call just before an object is destroyed.**

```python
class Temp:
    def __init__(self, name):
        self.name = name
    def __del__(self):
        print(f"{self.name} is being destroyed")

t = Temp("report")
del t
print("done")
```

```text
report is being destroyed
done
```

---

## 2. Why does it exist?

It gives a last chance to release something an object owns (a log message, an external handle). In practice better tools exist, so `__del__` is rarely needed.

---

## 3. When should I use it?

Use it as a **safety net** only, for example to warn that a resource was not closed. Do not use it as the main cleanup path. Use context managers (`with`) or explicit `close()` methods instead.

---

## 4. How does it work?

### When does it run?

In CPython, immediately when the reference count hits zero:

```python
class T:
    def __del__(self):
        print("gone")

a = T()
b = a
del a
print("a deleted")
del b
```

```text
a deleted
gone
```

### Safety-net pattern

```python
class Connection:
    def __init__(self):
        self.closed = False
    def close(self):
        self.closed = True
        print("closed properly")
    def __del__(self):
        if not self.closed:
            print("warning: connection was never closed")

c = Connection()
del c
```

```text
warning: connection was never closed
```

### Exceptions in `__del__`

They are printed to `stderr` and **ignored**; they never reach your code.

---

## 5. Syntax and rules

```python
class C:
    def __del__(self):
        ...        # no return value used; keep it short and safe
```

The method takes only `self`. It is not called by `del obj` directly; `del` only removes a name.

---

## 6. Parameters and return values

- `self`: the object being destroyed.
- Return value is ignored.

---

## 7. My practical examples

### Example 1: Both names must go

```python
class Noisy:
    def __init__(self, n): self.n = n
    def __del__(self): print("bye", self.n)

x = Noisy(1)
y = x
del x
print("x removed")
del y
```

```text
x removed
bye 1
```

### Example 2: Replacing a variable

```python
v = Noisy(2)
v = Noisy(3)       # old object loses its last reference
print("end")
```

```text
bye 2
end
```

### Example 3: With a context manager instead

```python
class Safe:
    def __enter__(self): return self
    def __exit__(self, *a): print("cleaned up")

with Safe():
    pass
```

```text
cleaned up
```

### Example 4: Practice

Write a class that counts live objects: increase in `__init__`, decrease in `__del__`.

---

## 8. Common mistakes

### Mistake 1: Using `__del__` to close files or locks.

It may run late or never (cycles, interpreter exit). Files and locks should use `with` so cleanup is guaranteed.

### Mistake 2: Raising exceptions in `__del__`.

They are swallowed and printed as a warning. You cannot catch them. Keep the method tiny and wrap risky code in `try/except`.

### Mistake 3: Assuming `del obj` calls `__del__`.

`del` removes the name. `__del__` runs only when the last reference goes away.

### Mistake 4: Using module globals in `__del__` at shutdown.

At interpreter exit, globals may already be `None`. Access to them can raise errors. Store what you need on `self`.

---

## 9. Edge cases

### 1. Objects in cycles may be finalised in any order.

Since Python 3.4 (PEP 442) they are collected safely, but you cannot rely on which object's `__del__` runs first.

### 2. `__del__` runs at most once per object.

Even if the object is resurrected and dies again, the finaliser is not called a second time.

### 3. Not guaranteed on exit.

At interpreter shutdown, remaining objects may not be finalised at all.

### 4. A subclass must call the parent's `__del__`.

If the parent frees something, `super().__del__()` is needed (if it exists) in the child.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Object Destruction | The process |
| Context Managers | Reliable alternative |
| weakref.finalize | Safer callback |
| Memory Management | Reference counting |
| __exit__() | Cleanup in `with` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain why `__del__` is only a safety net.
- [ ] I can replace `__del__` cleanup with `with` or `weakref.finalize`.
