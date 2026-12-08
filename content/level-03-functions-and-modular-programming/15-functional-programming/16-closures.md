---
title: "Closures"
type: python-concept
level: 3
topic: 15
tags: [closures]
---

## 1. What is it?

**In functional programming, closures are functions that carry data with them. They let you create specialised functions and hold private state without classes.**

```python
def make_counter():
    count = 0
    def next_value():
        nonlocal count
        count += 1
        return count
    return next_value

c = make_counter()
print(c(), c())
```

Output:

```text
1 2
```

---

## 2. Why does it exist?

Closures are the functional replacement for small objects: data plus behaviour.

---

## 3. When should I use it?

Use closures for factories, configuration, callbacks and memoisation. Prefer immutable captured data.

---

## 4. How does it work?

### Function factory (pure style)

```python
def make_tax(rate):
    return lambda price: price * (1 + rate)

gst = make_tax(0.18)
print(gst(100))
```

### Memoisation

```python
def memoize(f):
    cache = {}
    def wrapper(n):
        if n not in cache:
            cache[n] = f(n)
        return cache[n]
    return wrapper
```

### Compared with classes

```python
class Counter:
    def __init__(self): self.n = 0
    def __call__(self):
        self.n += 1
        return self.n
```

### Purity

A closure that only **reads** captured immutable values is pure. One that updates captured state is impure.

### Pitfalls

Late binding in loops; see the scope notes.

---

## 5. Syntax and rules

```text
def make(config):
    return lambda x: use(config, x)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Prefix

```python
def prefixer(p):
    return lambda s: p + s
print(prefixer(">> ")("hi"))
```

### Example 2: Validator

```python
def in_range(lo, hi):
    return lambda x: lo <= x <= hi
adult = in_range(18, 65)
print(adult(30), adult(70))
```

### Example 3: Pure closure

```python
def power(n):
    return lambda x: x ** n
print(list(map(power(2), range(4))))
```

### Example 4: Practice

Write `make_discount(pct)` returning a function that applies the discount.

---

## 8. Common mistakes

### Mistake 1: Updating captured state when you wanted purity.

### Mistake 2: Late binding.

### Mistake 3: Closures that capture big objects.

---

## 9. Edge cases

### 1. Closures keep captured objects alive.

### 2. Immutable captures are safest.

### 3. `functools.partial` is an alternative.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Closures (Level 03 Scope) | Details |
| Pure Functions | Read-only closures are pure |
| partial() | Alternative |
| Decorators | Use closures |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use closures in functional code.
- [ ] I know when they are pure.
