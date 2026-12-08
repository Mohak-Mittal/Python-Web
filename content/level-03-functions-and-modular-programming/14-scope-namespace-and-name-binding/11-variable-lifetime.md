---
title: "Variable Lifetime"
type: python-concept
level: 3
topic: 14
tags: [variable-lifetime]
---

## 1. What is it?

**Variable lifetime is how long a name or object exists. Local variables live during a function call; global variables live as long as the module; objects live while something refers to them.**

```python
def f():
    x = [1, 2, 3]     # exists during this call
    return len(x)

f()
# x no longer exists
```

---

## 2. Why does it exist?

Understanding lifetime helps you manage memory, avoid stale references and understand closures and garbage collection.

---

## 3. When should I use it?

Think about lifetime when holding large data, caching, using closures and writing long-running programs.

---

## 4. How does it work?

### Local names

Created when the function runs, destroyed when it ends (unless captured by a closure).

### Global names

Exist from definition until the module is unloaded or `del` is used.

### Objects: reference counting

An object is freed when **no names refer to it**.

```python
import sys
a = []
print(sys.getrefcount(a))     # count (usually 2 for a temporary)
b = a
del a
print(b)                      # still alive via b
```

### Closures extend lifetime

```python
def make():
    data = [1, 2, 3]
    def get():
        return data
    return get

g = make()                    # `data` lives on, referenced by the closure
```

### Weak references

```python
import weakref
class Thing: pass
t = Thing()
w = weakref.ref(t)
del t
print(w())                    # None: object freed
```

### Garbage collector

Handles reference cycles automatically (`gc` module).

---

## 5. Syntax and rules

```text
del name
sys.getrefcount(obj)
weakref.ref(obj)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Freed object

```python
import weakref
class A: pass
a = A()
r = weakref.ref(a)
print(r() is a)
del a
print(r())
```

### Example 2: Closure keeps data

```python
def counter():
    n = 0
    def inc():
        nonlocal n
        n += 1
        return n
    return inc
c = counter()
print(c(), c())
```

### Example 3: Delete a name

```python
x = 5
del x
try:
    x
except NameError:
    print("gone")
```

### Example 4: Practice

Show that an object stays alive while a second name refers to it.

---

## 8. Common mistakes

### Mistake 1: Holding references longer than needed.

### Mistake 2: Creating reference cycles with `__del__`.

### Mistake 3: Assuming `del` frees memory immediately.

---

## 9. Edge cases

### 1. Cycles are collected by the garbage collector.

### 2. CPython uses reference counting plus GC.

### 3. Interned small objects live for the whole program.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Closures | Extend lifetime |
| Name Binding | Names and objects |
| Garbage Collection | Level 07 |
| weakref | Non-owning references |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand variable and object lifetime.
- [ ] I know reference counting basics.
