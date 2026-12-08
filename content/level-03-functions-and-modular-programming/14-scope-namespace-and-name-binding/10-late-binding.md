---
title: "Late Binding"
type: python-concept
level: 3
topic: 14
tags: [late-binding]
---

## 1. What is it?

**Late binding means a name is looked up when the code runs, not when it is defined. Closures look up outer variables late.**

```python
funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])
```

Output:

```text
[2, 2, 2]
```

---

## 2. Why does it exist?

It is why functions see current values of globals and why closures in loops surprise beginners.

---

## 3. When should I use it?

Remember it when creating functions in loops or when outer variables change after a closure is made.

---

## 4. How does it work?

All lambdas share the **same** variable `i`. When called, they read `i`'s current value, which is 2 after the loop.

```python
def make():
    msg = "first"
    def show():
        return msg           # looked up at call time
    msg = "second"
    return show

print(make()())              # second
```

### Fixes

```python
# 1. default argument (early binding)
funcs = [lambda i=i: i for i in range(3)]

# 2. factory function
def make_const(i):
    return lambda: i
funcs = [make_const(i) for i in range(3)]

# 3. functools.partial
from functools import partial
funcs = [partial(int, i) for i in range(3)]
```

### Late binding is useful

Globals changed later are seen by functions:

```python
mode = "dev"
def show(): return mode
mode = "prod"
print(show())               # prod
```

---

## 5. Syntax and rules

```text
lambda: var           # late
lambda v=var: v       # early
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: The trap

```python
callbacks = []
for n in range(3):
    callbacks.append(lambda: n)
print([c() for c in callbacks])
```

### Example 2: Fixed

```python
callbacks = [(lambda n=n: n) for n in range(3)]
print([c() for c in callbacks])
```

### Example 3: Factory

```python
def make(n):
    return lambda: n
print([make(i)() for i in range(3)])
```

### Example 4: Practice

Create ten functions that each return their own multiplication table row.

---

## 8. Common mistakes

### Mistake 1: Creating closures in loops without fixing late binding.

### Mistake 2: Changing outer variables after creating closures.

### Mistake 3: Assuming closures copy values.

---

## 9. Edge cases

### 1. Closures hold variables, not values.

### 2. Loop variables survive after the loop.

### 3. Comprehension variables are separate per comprehension, not per iteration.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Early Binding | Fixing values |
| Closures | Hold variables |
| Free Variables | Looked up late |
| Cell Variables | Storage |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain late binding.
- [ ] I can fix loop closures.
