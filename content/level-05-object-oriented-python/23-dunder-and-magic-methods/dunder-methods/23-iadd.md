---
title: "__iadd__()"
type: python-method
level: 5
topic: 23
tags: [iadd]
---

## 1. What is it?

**`__iadd__(self, other)` defines the in-place addition `+=`. It should update the object itself and return it.**

```python
class Counter:
    def __init__(self, n=0): self.n = n
    def __iadd__(self, k):
        self.n += k
        return self             # must return the object to bind
    def __repr__(self): return f"Counter({self.n})"

c = Counter()
alias = c
c += 5
print(c, alias is c)
```

```text
Counter(5) True
```

---

## 2. Why does it exist?

For big mutable objects (lists, arrays, buffers) creating a new object on every `+=` is slow. In-place updates are faster and keep aliases in sync.

---

## 3. When should I use it?

Define it for **mutable** types where updating in place is natural and cheaper. For immutable values leave it out; `a += b` then becomes `a = a + b`.

---

## 4. How does it work?

### What `a += b` does

1. If `a` has `__iadd__`, call it and bind the **returned** object to the name `a`.
2. If it returns `NotImplemented` or is missing, use `a = a + b` (`__add__` / `__radd__`).

```python
class NoInPlace:
    def __init__(self, v): self.v = v
    def __add__(self, o): return NoInPlace(self.v + o)

x = NoInPlace(1)
y = x
x += 2
print(x is y, x.v, y.v)
```

```text
False 3 1
```

### Lists change in place; tuples do not

```python
a = [1]; b = a
a += [2]
print(b)

t = (1,); u = t
t += (2,)
print(u, t)
```

```text
[1, 2]
(1,) (1, 2)
```

### Forgetting `return self`

```python
class Bad:
    def __init__(self): self.n = 0
    def __iadd__(self, k): self.n += k       # returns None!

b = Bad()
b += 1
print(b)
```

```text
None
```

The name `b` is now `None`.

---

## 5. Syntax and rules

```python
def __iadd__(self, other):
    # modify self
    return self
```

---

## 6. Parameters and return values

- `other`: right operand.
- Returns the object that the name should refer to (normally `self`), or `NotImplemented`.

---

## 7. My practical examples

### Example 1: Custom collection

```python
class Bag:
    def __init__(self): self.items = []
    def __iadd__(self, x):
        self.items.append(x)
        return self

bag = Bag()
bag += "a"
bag += "b"
print(bag.items)
```

```text
['a', 'b']
```

### Example 2: Alias sees the change

```python
other = bag
bag += "c"
print(other.items)
```

```text
['a', 'b', 'c']
```

### Example 3: Fallback to __add__ for unsupported

```python
class S:
    def __init__(self, v): self.v = v
    def __iadd__(self, o): return NotImplemented
    def __add__(self, o): return S(self.v + o)
s = S(1); t = s
s += 4
print(s.v, t.v)
```

```text
5 1
```

### Example 4: Practice

Create `Matrix` with `+=` that updates in place, and `+` that returns a new matrix. Test with an alias.

---

## 8. Common mistakes

### Mistake 1: Forgetting `return self`.

The name becomes `None` after `x += 1`. Always return the object.

### Mistake 2: Mutating in `__add__`.

`+` must create a new object. Only `__iadd__` may mutate.

### Mistake 3: Defining `__iadd__` for immutable types.

It makes no sense; return a new object from `__add__` and omit `__iadd__`.

### Mistake 4: Surprising aliasing.

In-place updates change every name that refers to the object. Document it.

---

## 9. Edge cases

### 1. `+=` on a list stored inside a tuple.

`t = ([1],); t[0] += [2]` raises `TypeError` because the tuple cannot be reassigned, yet the inner list was already extended in place. A classic trap.

### 2. `__iadd__` may return a new object.

It is allowed; the name just binds to it.

### 3. Other in-place methods.

`__isub__`, `__imul__`, `__itruediv__`, `__ifloordiv__`, `__imod__`, `__ipow__` and others work the same way.

### 4. Evaluation order.

The target is evaluated once: `d[f()] += 1` calls `f()` once.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __add__() | Fallback |
| Magic Methods and Operator Overloading | In-place family |
| Mutable vs Immutable | Why it matters |
| Object References | Aliasing |
| list | In-place `+=` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write `__iadd__` that returns `self`.
- [ ] I can explain how `+=` falls back to `+`.
