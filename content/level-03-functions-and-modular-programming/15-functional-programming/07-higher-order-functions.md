---
title: "Higher-Order Functions"
type: python-concept
level: 3
topic: 15
tags: [higher-order-functions]
---

## 1. What is it?

**Higher-order functions take functions as arguments or return functions. In functional programming they are the main building blocks.**

```python
def apply_all(funcs, x):
    return [f(x) for f in funcs]

print(apply_all([abs, str, float], -3))
```

---

## 2. Why does it exist?

They let you separate *what to do* from *how to loop*, giving short, reusable code.

---

## 3. When should I use it?

Use them for transformation pipelines, strategies, callbacks and decorators.

---

## 4. How does it work?

### Built-in higher-order functions

```python
list(map(len, ["a", "bb"]))              # [1, 2]
list(filter(None, [0, 1, 2]))            # [1, 2]
sorted(["bb", "a"], key=len)
max([1, 5, 3], key=lambda n: -n)
from functools import reduce, partial
```

### Return a function

```python
def multiplier(n):
    return lambda x: x * n
double = multiplier(2)
```

### Take and return

```python
def twice(f):
    return lambda x: f(f(x))
print(twice(lambda n: n + 3)(1))          # 7
```

### Decorators

A decorator is a higher-order function that returns a modified function.

### Benefits

Reuse, abstraction, and fewer loops.

---

## 5. Syntax and rules

```text
def hof(f, data): return [f(d) for d in data]
def maker(n): return lambda x: ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Apply

```python
def apply(f, items):
    return [f(i) for i in items]
print(apply(str.upper, ["a", "b"]))
```

### Example 2: Pipeline

```python
steps = [str.strip, str.lower]
def run(text, steps):
    for s in steps:
        text = s(text)
    return text
print(run("  HI ", steps))
```

### Example 3: Factory

```python
def power(n):
    return lambda x: x ** n
print(power(3)(2))
```

### Example 4: Practice

Write `apply_n(f, n, x)` that applies `f` to `x` n times.

---

## 8. Common mistakes

### Mistake 1: Calling the function instead of passing it.

### Mistake 2: Overly generic abstractions.

### Mistake 3: Complex lambdas.

---

## 9. Edge cases

### 1. `map`/`filter` return lazy iterators.

### 2. Decorators are HOFs.

### 3. Methods can be passed (`str.upper`).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Higher-Order Functions (Level 03 Functions) | Details |
| map() / filter() / reduce() | Standard HOFs |
| Closures | Returned functions |
| partial() | Create new functions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write and use higher-order functions.
- [ ] I know the built-in ones.
