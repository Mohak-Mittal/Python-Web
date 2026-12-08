---
title: "Global Scope"
type: python-concept
level: 3
topic: 14
tags: [global-scope]
---

## 1. What is it?

**Global scope is the top level of a module (file). Names defined there are visible everywhere in that file.**

```python
GREETING = "Hello"

def greet(name):
    return GREETING + ", " + name

print(greet("Asha"))
```

---

## 2. Why does it exist?

Constants and shared helpers need to be reachable from many functions.

---

## 3. When should I use it?

Use globals for constants, imports and function/class definitions. Avoid changing global variables from inside functions.

---

## 4. How does it work?

```python
count = 0                    # global

def show():
    return count             # can READ globals

def bad_increment():
    # count += 1             # UnboundLocalError (assignment makes it local)
    pass

def increment():
    global count             # declare intent
    count += 1

increment()
print(count)                 # 1
```

### What lives in global scope

Imports, functions, classes and variables defined at the top level.

### Module globals

```python
import math
print(math.__name__)
print(__name__)              # '__main__' when run as a script
print(sorted(k for k in globals() if not k.startswith("__")))
```

### Why avoid mutable globals

They make code hard to test and debug: any function can change them.

---

## 5. Syntax and rules

```text
NAME = value          # module level
global NAME           # inside a function to assign
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Constant

```python
TAX = 0.18
def with_tax(p):
    return p * (1 + TAX)
print(with_tax(100))
```

### Example 2: Global counter

```python
calls = 0
def track():
    global calls
    calls += 1
track(); track()
print(calls)
```

### Example 3: Better design

```python
def increment(n):
    return n + 1
print(increment(5))
```

### Example 4: Practice

Replace a global counter with a function that takes and returns the count.

---

## 8. Common mistakes

### Mistake 1: Assigning a global inside a function without `global`.

### Mistake 2: Overusing global variables.

### Mistake 3: Mutating shared global lists unexpectedly.

---

## 9. Edge cases

### 1. Reading a global needs no keyword.

### 2. Mutating a global list works without `global`, rebinding does not.

### 3. Each module has its own globals.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| global Keyword | Assigning |
| Local Scope | Inside functions |
| Module Caching | Shared module state |
| Pure Functions | Alternative design |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I know global scope rules.
- [ ] I use `global` only when necessary.
