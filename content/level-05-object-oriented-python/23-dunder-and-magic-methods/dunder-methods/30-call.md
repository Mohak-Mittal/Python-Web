---
title: "__call__()"
type: python-method
level: 5
topic: 23
tags: [call]
---

## 1. What is it?

**`__call__(self, ...)` makes an instance callable like a function: `obj(...)`.**

```python
class Multiplier:
    def __init__(self, k): self.k = k
    def __call__(self, x):
        return x * self.k

double = Multiplier(2)
print(double(21), callable(double))
```

```text
42 True
```

---

## 2. Why does it exist?

It lets you build function-like objects that **remember state** and can have extra methods, a cleaner choice than long closures in some cases.

---

## 3. When should I use it?

Use it for configurable callables, decorators with state, callbacks that keep counts, and strategy objects.

---

## 4. How does it work?

### `obj(args)` means `type(obj).__call__(obj, args)`

### Stateful callable

```python
class Counter:
    def __init__(self): self.calls = 0
    def __call__(self):
        self.calls += 1
        return self.calls

c = Counter()
c(); c()
print(c(), c.calls)
```

```text
3 3
```

### As a decorator

```python
class CountCalls:
    def __init__(self, fn):
        self.fn, self.n = fn, 0
    def __call__(self, *a, **kw):
        self.n += 1
        return self.fn(*a, **kw)

@CountCalls
def hello(): return "hi"

hello(); hello()
print(hello.n)
```

```text
2
```

### Classes are callable too

`Class(...)` calls the **metaclass's** `__call__`, which runs `__new__` and `__init__`.

### Checking

`callable(x)` is true when `type(x)` defines `__call__`.

---

## 5. Syntax and rules

```python
def __call__(self, *args, **kwargs):
    ...
```

---

## 6. Parameters and return values

- Any parameters you like after `self`; returns anything.

---

## 7. My practical examples

### Example 1: Strategy object

```python
class Discount:
    def __init__(self, pct): self.pct = pct
    def __call__(self, price): return price * (1 - self.pct / 100)

for rule in (Discount(10), Discount(25)):
    print(rule(200))
```

```text
180.0
150.0
```

### Example 2: Not callable

```python
class Plain: pass
Plain()()
```

```text
TypeError: 'Plain' object is not callable
```

### Example 3: Use with map

```python
print(list(map(Multiplier(3), [1, 2, 3])))
```

```text
[3, 6, 9]
```

### Example 4: Practice

Create a `Memoize` callable class that caches results in a dictionary.

---

## 8. Common mistakes

### Mistake 1: Defining `__call__` on the instance.

`obj.__call__ = ...` is ignored by `obj()`; special methods are looked up on the class.

### Mistake 2: Forgetting `self`.

`def __call__(x)` makes the instance consume the first argument.

### Mistake 3: Overusing callable objects.

If there is no state, a plain function is simpler.

### Mistake 4: Decorator class losing metadata.

A class-based decorator does not copy `__name__` and `__doc__`; use `functools.update_wrapper(self, fn)`.

---

## 9. Edge cases

### 1. Methods on callable objects.

You can add helper methods (`reset()`, `stats()`), which plain functions cannot have as cleanly.

### 2. Class-based decorators and methods.

They are not descriptors by default, so decorating a method needs `__get__` to bind `self`.

### 3. `functools.partial` is a callable object.

It stores a function and arguments and implements `__call__`.

### 4. Async.

An object is awaitable via `__await__`, not `__call__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Functions | What callables imitate |
| Decorators | Class-based |
| Closures | Alternative |
| functools | `partial`, `update_wrapper` |
| Special Method Lookup | Why instance patches fail |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write a stateful callable class.
- [ ] I can use `__call__` in a class-based decorator.
