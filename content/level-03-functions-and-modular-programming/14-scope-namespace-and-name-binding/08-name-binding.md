---
title: "Name Binding"
type: python-concept
level: 3
topic: 14
tags: [name-binding]
---

## 1. What is it?

**Name binding is attaching a name to an object. Assignment, `def`, `class`, `import`, `for` and `with ... as` all bind names.**

```python
x = 5               # binds x
def f(): pass       # binds f
import math         # binds math
for i in range(2):  # binds i
    pass
```

---

## 2. Why does it exist?

In Python, variables are names bound to objects, not boxes holding values. This explains aliasing, mutability and many surprises.

---

## 3. When should I use it?

Think "name bound to object" whenever you assign, pass arguments or copy data.

---

## 4. How does it work?

```python
a = [1, 2]
b = a              # binds b to the SAME object
b.append(3)
print(a)           # [1, 2, 3]

a = [9]            # rebinds a to a NEW object
print(b)           # [1, 2, 3]
```

### What binds names

| Statement | Binds |
|---|---|
| `x = ...` | `x` |
| `def f` / `class C` | `f` / `C` |
| `import m` / `from m import n` | `m` / `n` |
| `for v in ...` | `v` |
| `with open() as f` | `f` |
| `except E as e` | `e` (removed after the block) |
| `x := ...` | `x` |

### Unbinding

```python
del x            # removes the name, not necessarily the object
```

### Where the name lives

Binding happens in the **current scope**, unless `global`/`nonlocal`.

### Check identity

```python
print(a is b, id(a) == id(b))
```

---

## 5. Syntax and rules

```text
name = object
del name
global name / nonlocal name
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Two names, one object

```python
x = [1]
y = x
y.append(2)
print(x)
```

### Example 2: Rebinding

```python
s = "a"
t = s
s += "b"
print(s, t)
```

### Example 3: Bound by `except`

```python
try:
    1 / 0
except ZeroDivisionError as err:
    msg = str(err)
print(msg)
```

### Example 4: Practice

Find five statements that bind names and show them with `print(locals())`.

---

## 8. Common mistakes

### Mistake 1: Thinking `b = a` copies data.

### Mistake 2: Forgetting that `except ... as e` unbinds `e`.

### Mistake 3: Rebinding vs mutating confusion.

---

## 9. Edge cases

### 1. `del` removes the name only.

### 2. Objects are freed when no names refer to them.

### 3. Function parameters are bound at call time.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Variable Shadowing | Hiding names |
| Aliasing | Two names, one object |
| Namespaces | Where names live |
| Early / Late Binding | Timing |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can describe name binding.
- [ ] I distinguish rebinding from mutation.
