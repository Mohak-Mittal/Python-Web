---
title: "Object Destruction"
type: python-concept
level: 5
topic: 21
tags: [object-destruction]
---

## 1. What is it?

**Object destruction is what happens when Python removes an object from memory because nothing refers to it any more.**

```python
import sys
x = [1, 2, 3]
y = x
print(sys.getrefcount(x) - 1)      # references: x and y (minus the call's own)
del y
print(sys.getrefcount(x) - 1)
```

```text
2
1
```

Python does this automatically; you do not free memory by hand.

---

## 2. Why does it exist?

Memory is limited. Automatic cleanup frees you from manual `free()` calls and prevents most memory leaks.

---

## 3. When should I use it?

You mostly **do not** think about destruction. It matters when an object holds an outside resource (file, socket, lock) or when you hit reference cycles. For resources, use `with` statements, not destruction.

---

## 4. How does it work?

### Two systems work together (CPython)

1. **Reference counting:** every object counts how many names point to it. When the count reaches 0 the object is destroyed immediately.
2. **Cyclic garbage collector:** finds groups of objects that only refer to each other and frees them.

```python
class Noisy:
    def __init__(self, name):
        self.name = name
    def __del__(self):
        print("destroyed", self.name)

a = Noisy("A")
b = a
del a
print("after del a")
del b
print("after del b")
```

```text
after del a
destroyed A
after del b
```

The object dies only after **both** names are gone.

### Cycles

```python
import gc
class Node:
    def __init__(self, name):
        self.name = name
        self.other = None
    def __del__(self):
        print("freed", self.name)

n1, n2 = Node("n1"), Node("n2")
n1.other, n2.other = n2, n1
del n1, n2
print("names deleted")
gc.collect()
print("collected")
```

```text
names deleted
freed n1
freed n2
collected
```

Reference counts never reach 0 here, so the garbage collector steps in.

### Weak references

`weakref.ref(obj)` points to an object **without** keeping it alive.

---

## 5. Syntax and rules

```python
del name                 # remove a name (not necessarily the object)
import gc
gc.collect()             # force a cycle check
import weakref
r = weakref.ref(obj)     # does not add to the reference count
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Reference count

```python
import sys
data = [10, 20]
alias = data
print(sys.getrefcount(data) - 1)
alias = None
print(sys.getrefcount(data) - 1)
```

```text
2
1
```

### Example 2: Weak reference

```python
import weakref
class Thing: pass
t = Thing()
r = weakref.ref(t)
print(r() is t)
del t
print(r())
```

```text
True
None
```

### Example 3: Context manager is the right cleanup tool

```python
class Resource:
    def __enter__(self):
        print("open")
        return self
    def __exit__(self, *exc):
        print("close")

with Resource():
    print("working")
```

```text
open
working
close
```

### Example 4: Practice

Create two objects that reference each other, delete the names, and use `gc.collect()` to free them. Add `__del__` prints to watch.

---

## 8. Common mistakes

### Mistake 1: Relying on `__del__` for cleanup.

Timing is not guaranteed on every Python implementation, and errors inside `__del__` are ignored. Use `with` or `try/finally` for files and locks.

### Mistake 2: Thinking `del x` destroys the object.

`del x` only removes the name `x`. The object is destroyed only if no other references remain.

### Mistake 3: Creating reference cycles with `__del__` and large data.

Cycles are freed later by the garbage collector, so memory stays high for a while. Break cycles with `weakref` when objects point at each other.

### Mistake 4: Holding hidden references.

A list, a cache or a traceback can keep an object alive. If something "should be gone" but is not, look for those references.

---

## 9. Edge cases

### 1. Interpreter exit may skip `__del__`.

At shutdown, module globals are cleared in an unpredictable order, so `__del__` may run late, early or not at all.

### 2. PyPy and other implementations differ.

CPython frees objects immediately via reference counting; others may wait for garbage collection. Never depend on exact timing.

### 3. An object can be "resurrected".

If `__del__` stores `self` somewhere, the object becomes reachable again and lives on. Python allows this but calls `__del__` only once.

### 4. `gc.collect()` returns a number.

It returns how many unreachable objects it found. The value depends on your program's state, so do not print it in tests.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __del__() | Finaliser method |
| Object References | Names pointing to objects |
| Memory Management | Reference counting in depth |
| weakref | Non-owning references |
| Context Managers | Reliable cleanup |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain reference counting and the cycle collector.
- [ ] I can use `weakref` and `with` for safe cleanup.
