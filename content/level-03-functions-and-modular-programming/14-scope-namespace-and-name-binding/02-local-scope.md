---
title: "Local Scope"
type: python-concept
level: 3
topic: 14
tags: [local-scope]
---

## 1. What is it?

**Local scope is the area inside a function. Names created there exist only while the function runs.**

```python
def f():
    x = 5
    return x

f()
# print(x)    # NameError: x is not defined here
```

---

## 2. Why does it exist?

Local names keep functions independent: one function cannot accidentally change another's variables.

---

## 3. When should I use it?

Create variables locally whenever possible. Pass data in with parameters and out with `return`.

---

## 4. How does it work?

```python
def area(w, h):
    result = w * h          # local
    return result

print(area(2, 3))
# print(result)             # NameError
```

### Parameters are local

### Each call gets its own locals

```python
def counter():
    n = 0
    n += 1
    return n

print(counter(), counter())      # 1 1
```

### Reading global vs assigning

```python
g = 10
def read():
    return g         # reads the global
def assign():
    g = 20           # creates a NEW local g
    return g
print(read(), assign(), g)       # 10 20 10
```

### UnboundLocalError

```python
def bad():
    print(g)         # which g? Python decides g is local (assigned below)
    g = 5
# bad()              # UnboundLocalError
```

---

## 5. Syntax and rules

```text
def f():
    name = value     # local
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Isolation

```python
def a():
    x = 1
    return x
def b():
    x = 2
    return x
print(a(), b())
```

### Example 2: Locals dict

```python
def f(p):
    q = 1
    return dict(locals())
print(f(7))
```

### Example 3: Shadowing

```python
v = "global"
def f():
    v = "local"
    return v
print(f(), v)
```

### Example 4: Practice

Trigger and explain an `UnboundLocalError`.

---

## 8. Common mistakes

### Mistake 1: Expecting local variables to survive after the call.

### Mistake 2: Assigning to a global name without `global`.

### Mistake 3: UnboundLocalError from read-then-assign.

---

## 9. Edge cases

### 1. Locals are decided at compile time.

### 2. Parameters count as local variables.

### 3. Loop variables are local too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Global Scope | Outside functions |
| global Keyword | Assign to globals |
| Variable Lifetime | How long names live |
| LEGB Rule | Lookup order |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand local scope.
- [ ] I can explain UnboundLocalError.
