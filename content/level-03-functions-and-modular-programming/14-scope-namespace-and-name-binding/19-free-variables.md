---
title: "Free Variables"
type: python-concept
level: 3
topic: 14
tags: [free-variables]
---

## 1. What is it?

**A free variable is a variable used inside a function but defined in an enclosing function (not local and not global).**

```python
def outer():
    factor = 3
    def inner(x):
        return x * factor     # `factor` is free in inner
    return inner

f = outer()
print(f.__code__.co_freevars)
```

Output:

```text
('factor',)
```

---

## 2. Why does it exist?

Free variables are what closures capture. Knowing the term helps you read bytecode and error messages.

---

## 3. When should I use it?

Recognise them when debugging closures and decorators.

---

## 4. How does it work?

### Names in a function

| Kind | Meaning |
|---|---|
| Local | assigned in the function |
| Free | used but defined in an enclosing function |
| Global | module level |
| Built-in | provided by Python |

```python
def f():
    a = 1                # local
    def g():
        return a + len   # a is free, len is built-in
    return g
```

### Check

```python
g = f()
print(g.__code__.co_freevars)       # ('a',)
print(g.__code__.co_varnames)       # ()
print(g.__closure__[0].cell_contents)
```

### Bytecode

Free variables are read with `LOAD_DEREF`:

```python
import dis
dis.dis(g)
```

---

## 5. Syntax and rules

```text
fn.__code__.co_freevars
fn.__closure__
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: List free variables

```python
def make(a, b):
    def inner():
        return a + b
    return inner
print(make(1, 2).__code__.co_freevars)
```

### Example 2: Values

```python
fn = make(1, 2)
print([c.cell_contents for c in fn.__closure__])
```

### Example 3: Not free

```python
def f():
    x = 1
    return x
print(f.__code__.co_freevars)
```

### Example 4: Practice

Write a nested function with three free variables and list them.

---

## 8. Common mistakes

### Mistake 1: Confusing free and global variables.

### Mistake 2: Expecting free variables in top-level functions.

### Mistake 3: Forgetting `nonlocal` to assign.

---

## 9. Edge cases

### 1. Top-level functions have no free variables.

### 2. Free variables must be defined in an enclosing function scope.

### 3. `co_freevars` lists them.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Closures | Capture free variables |
| Cell Variables | The outer side |
| Enclosing Scope | Where they live |
| dis | `LOAD_DEREF` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can identify free variables.
- [ ] I can inspect `co_freevars`.
