---
title: "Early Binding"
type: python-concept
level: 3
topic: 14
tags: [early-binding]
---

## 1. What is it?

**Early binding means a value is fixed at the time something is created. Default arguments are early bound: they are evaluated once, when `def` runs.**

```python
x = 1
def f(a=x):
    return a

x = 2
print(f())
```

Output:

```text
1
```

---

## 2. Why does it exist?

Early binding lets you capture the current value, which is the standard fix for the loop-and-lambda trap.

---

## 3. When should I use it?

Use default arguments to capture the value of a variable at definition time.

---

## 4. How does it work?

### Default arguments

```python
import time
def stamp(t=time.time()):     # evaluated ONCE at definition
    return t

print(stamp() == stamp())     # True (same time each call)
```

### Capturing loop variables

```python
funcs = [lambda i=i: i for i in range(3)]
print([f() for f in funcs])   # [0, 1, 2]   (early binding)
```

### Compare with late binding

```python
funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])   # [2, 2, 2]  (looked up when called)
```

### `functools.partial`

```python
from functools import partial
funcs = [partial(pow, 2, i) for i in range(3)]
print([f() for f in funcs])   # [1, 2, 4]
```

### Mutable default warning

Early binding of a mutable object means it is shared by all calls.

---

## 5. Syntax and rules

```text
lambda x=x: ...
def f(arg=value): ...
partial(func, value)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Snapshot

```python
rate = 0.1
def price(p, r=rate):
    return p * (1 + r)
rate = 0.5
print(price(100))
```

### Example 2: Fix loop

```python
buttons = [(lambda n=n: n * n) for n in range(4)]
print([b() for b in buttons])
```

### Example 3: partial

```python
from functools import partial
add10 = partial(lambda a, b: a + b, 10)
print(add10(5))
```

### Example 4: Practice

Fix a list of lambdas created in a loop so that each returns its own index.

---

## 8. Common mistakes

### Mistake 1: Mutable defaults shared across calls.

### Mistake 2: Expecting defaults to follow later changes.

### Mistake 3: Using time-based defaults.

---

## 9. Edge cases

### 1. Defaults live in `__defaults__`.

### 2. `partial` is a clean alternative.

### 3. Early binding is usually what you want for loop variables.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Late Binding | The opposite |
| Default Arguments | Early bound |
| Closures | Late-bound variables |
| Lambda Functions | Loop trap |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand early binding.
- [ ] I can capture loop values.
