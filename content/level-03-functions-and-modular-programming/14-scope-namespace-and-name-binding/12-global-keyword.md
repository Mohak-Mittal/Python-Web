---
title: "global Keyword"
type: python-concept
level: 3
topic: 14
tags: [global-keyword]
---

## 1. What is it?

**The `global` keyword inside a function says that a name refers to the module-level variable, so assignments change the global.**

```python
counter = 0

def increment():
    global counter
    counter += 1

increment()
print(counter)
```

Output:

```text
1
```

---

## 2. Why does it exist?

Without it, assigning to a name inside a function creates a new local variable.

---

## 3. When should I use it?

Use it rarely, for module-level state such as configuration or counters. Prefer parameters and return values.

---

## 4. How does it work?

```python
x = 10
def f():
    x = 20          # new local x
f()
print(x)            # 10

def g():
    global x
    x = 20          # changes the global
g()
print(x)            # 20
```

### Reading needs no `global`

```python
def read():
    return x
```

### Mutating needs no `global`

```python
items = []
def add(v):
    items.append(v)     # changes the object, not the binding
```

### Create a global from inside

```python
def make():
    global created
    created = "now exists"
make()
print(created)
```

### Rules

- `global` must appear before the name is used in that function.
- It cannot be used for parameters.

### Better design

```python
def increment(n):
    return n + 1
counter = increment(counter)
```

---

## 5. Syntax and rules

```text
global name1, name2
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Counter

```python
hits = 0
def hit():
    global hits
    hits += 1
hit(); hit()
print(hits)
```

### Example 2: Config

```python
DEBUG = False
def set_debug(v):
    global DEBUG
    DEBUG = v
set_debug(True)
print(DEBUG)
```

### Example 3: No global needed

```python
log = []
def record(m):
    log.append(m)
record("a")
print(log)
```

### Example 4: Practice

Rewrite a global-counter program to use parameters and return values.

---

## 8. Common mistakes

### Mistake 1: Forgetting `global` and creating a local variable.

### Mistake 2: Using `global` for parameters (`SyntaxError`).

### Mistake 3: Overusing globals.

---

## 9. Edge cases

### 1. `global` affects the whole function body.

### 2. Needed only for rebinding.

### 3. Each module has its own globals.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Global Scope | Where globals live |
| nonlocal Keyword | For enclosing variables |
| Pure Functions | Avoid globals |
| Name Binding | Rebinding vs mutating |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `global` correctly.
- [ ] I prefer parameters and returns.
