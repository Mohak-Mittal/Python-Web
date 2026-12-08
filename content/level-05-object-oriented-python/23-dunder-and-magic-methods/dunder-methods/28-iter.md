---
title: "__iter__()"
type: python-method
level: 5
topic: 23
tags: [iter]
---

## 1. What is it?

**`__iter__(self)` makes an object iterable: it returns an iterator, which `for` loops, `list()`, `sum()` and many other tools then use.**

```python
class Countdown:
    def __init__(self, start): self.start = start
    def __iter__(self):
        n = self.start
        while n > 0:
            yield n
            n -= 1

print(list(Countdown(3)))
for x in Countdown(2):
    print(x)
```

```text
[3, 2, 1]
2
1
```

---

## 2. Why does it exist?

The iteration protocol is how Python loops over anything: lists, files, dicts, generators, and your own classes.

---

## 3. When should I use it?

Define it for collections, data streams and anything that holds a sequence of values. The simplest way is to make `__iter__` a generator function.

---

## 4. How does it work?

### Iterable vs iterator

| | Iterable | Iterator |
|---|---|---|
| Has | `__iter__` | `__iter__` and `__next__` |
| `iter(x)` | returns a new iterator | returns itself |
| Reusable? | yes (new iterator each time) | no (used up) |

### What `for x in obj` does

1. `it = iter(obj)` (calls `obj.__iter__()`).
2. Repeatedly `next(it)` until `StopIteration`.

### Generator `__iter__`

A generator gives a **fresh** iterator on every call, so the object can be looped many times:

```python
c = Countdown(3)
print(list(c), list(c))
```

```text
[3, 2, 1] [3, 2, 1]
```

### Returning `self` makes it single-use

```python
class Once:
    def __init__(self): self.i = 0
    def __iter__(self): return self
    def __next__(self):
        if self.i >= 2: raise StopIteration
        self.i += 1
        return self.i

o = Once()
print(list(o), list(o))
```

```text
[1, 2] []
```

---

## 5. Syntax and rules

```python
def __iter__(self):
    return iter(self._items)        # delegate
    # or: yield ...                 # generator
```

---

## 6. Parameters and return values

- Only `self`; must return an **iterator** (an object with `__next__`).

---

## 7. My practical examples

### Example 1: Delegating to an inner list

```python
class Team:
    def __init__(self, names): self._names = names
    def __iter__(self): return iter(self._names)

print([n.upper() for n in Team(["a", "b"])])
```

```text
['A', 'B']
```

### Example 2: Returning a non-iterator

```python
class Bad:
    def __iter__(self): return 5
list(Bad())
```

```text
TypeError: iter() returned non-iterator of type 'int'
```

### Example 3: Multiple independent loops

```python
t = Team(["x", "y"])
print([(a, b) for a in t for b in t])
```

```text
[('x', 'x'), ('x', 'y'), ('y', 'x'), ('y', 'y')]
```

### Example 4: Practice

Write `Fibonacci(limit)` whose `__iter__` is a generator producing values below `limit`.

---

## 8. Common mistakes

### Mistake 1: Returning `self` without `__next__`.

`iter()` then fails with `TypeError: iter() returned non-iterator`.

### Mistake 2: Making a one-shot iterable by accident.

If `__iter__` returns `self`, a second loop gets nothing because the state is used up.

### Mistake 3: Mutating the collection during iteration.

Changing a list or dict while looping can skip items or raise `RuntimeError`.

### Mistake 4: Raising `StopIteration` inside a generator.

Since Python 3.7 it becomes `RuntimeError`. Use `return` to finish a generator.

---

## 9. Edge cases

### 1. Iterables are unpackable.

`a, b = obj` and `*rest` use the iteration protocol.

### 2. `iter(callable, sentinel)`.

The two-argument form creates an iterator that calls `callable` until it returns `sentinel`.

### 3. `__reversed__`.

Define it for `reversed(obj)` support without needing `__len__` and `__getitem__`.

### 4. `yield from`.

Delegates to another iterable inside a generator `__iter__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __next__() | Iterator method |
| Iterators and Iterables | Concept |
| Generators | Easiest way |
| __getitem__() | Old protocol |
| __contains__() | `in` fallback |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can make a class iterable using a generator.
- [ ] I can explain iterable versus iterator.
