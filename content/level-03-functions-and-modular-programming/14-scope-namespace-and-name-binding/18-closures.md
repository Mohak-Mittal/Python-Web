---
title: "Closures"
type: python-concept
level: 3
topic: 14
tags: [closures]
---

## 1. What is it?

**A closure is a function that remembers variables from the scope where it was created, even after that scope has finished.**

```python
def make_multiplier(n):
    def multiply(x):
        return x * n
    return multiply

triple = make_multiplier(3)
print(triple(5))
```

Output:

```text
15
```

---

## 2. Why does it exist?

Closures let functions carry private data with them, without classes or globals.

---

## 3. When should I use it?

Use them for function factories, decorators, callbacks with state, counters and caches.

---

## 4. How does it work?

A closure needs:

1. A nested function.
2. That uses a variable from the enclosing function (a **free variable**).
3. And the nested function is returned or stored.

```python
def counter():
    count = 0
    def inc():
        nonlocal count
        count += 1
        return count
    return inc

a, b = counter(), counter()
print(a(), a(), b())             # 1 2 1
```

### Inspect

```python
print(triple.__closure__)                    # tuple of cells
print(triple.__closure__[0].cell_contents)   # 3
print(triple.__code__.co_freevars)           # ('n',)
```

### Late binding warning

Closures keep **variables**, not copies of values.

### Uses

Decorators, partial application, memoisation, event handlers.

---

## 5. Syntax and rules

```text
def outer(args):
    free = ...
    def inner(): use free
    return inner
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Greeter

```python
def greeter(greeting):
    def greet(name):
        return f"{greeting}, {name}"
    return greet
print(greeter("Hi")("Asha"))
```

### Example 2: Cache

```python
def memo(f):
    cache = {}
    def wrapper(x):
        if x not in cache:
            cache[x] = f(x)
        return cache[x]
    return wrapper

@memo
def slow_square(x):
    return x * x
print(slow_square(4), slow_square(4))
```

### Example 3: Inspect

```python
print(triple.__code__.co_freevars)
```

### Example 4: Practice

Write a closure `make_counter(step)` that counts by a given step.

---

## 8. Common mistakes

### Mistake 1: Forgetting `nonlocal` to update.

### Mistake 2: Late binding in loops.

### Mistake 3: Expecting copies of values.

---

## 9. Edge cases

### 1. Each closure has its own cells.

### 2. Closures keep outer data alive.

### 3. Classes can do the same job more explicitly.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Free Variables | Variables used from outside |
| Cell Variables | How they are stored |
| nonlocal Keyword | Updating |
| Decorators | Closures that wrap functions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write and explain closures.
- [ ] I can inspect `__closure__`.
