---
title: "nonlocal Keyword"
type: python-concept
level: 3
topic: 14
tags: [nonlocal-keyword]
---

## 1. What is it?

**The `nonlocal` keyword lets an inner function assign to a variable in the nearest enclosing function (not global).**

```python
def counter():
    count = 0
    def inc():
        nonlocal count
        count += 1
        return count
    return inc

c = counter()
print(c(), c(), c())
```

Output:

```text
1 2 3
```

---

## 2. Why does it exist?

Without `nonlocal`, assigning in the inner function creates a new local variable and the outer one never changes.

---

## 3. When should I use it?

Use it in closures that keep and update state: counters, accumulators, caches.

---

## 4. How does it work?

```python
def outer():
    x = 1
    def inner():
        x = 2             # local to inner
    inner()
    return x              # 1

def outer2():
    x = 1
    def inner():
        nonlocal x
        x = 2             # changes outer2's x
    inner()
    return x              # 2
```

### Rules

- The variable must already exist in an enclosing function.
- It cannot refer to globals (use `global`).
- Declare it before use in that function.

```python
# def f():
#     nonlocal y          # SyntaxError: no binding for nonlocal 'y' found
```

### Alternatives

Use a mutable container, or a class:

```python
def counter():
    state = [0]
    def inc():
        state[0] += 1
        return state[0]
    return inc
```

---

## 5. Syntax and rules

```text
nonlocal name
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Accumulator

```python
def make_acc():
    total = 0
    def add(n):
        nonlocal total
        total += n
        return total
    return add
a = make_acc()
print(a(5), a(10))
```

### Example 2: Toggle

```python
def toggler():
    on = False
    def flip():
        nonlocal on
        on = not on
        return on
    return flip
t = toggler()
print(t(), t())
```

### Example 3: Without nonlocal

```python
def f():
    n = 0
    def g():
        n = 1
    g()
    return n
print(f())
```

### Example 4: Practice

Write a closure that counts how many times it has been called and the last argument.

---

## 8. Common mistakes

### Mistake 1: Using `nonlocal` for a global variable.

### Mistake 2: Using it at module level.

### Mistake 3: Forgetting it and creating a local copy.

---

## 9. Edge cases

### 1. The variable must exist in an enclosing scope.

### 2. Closures with mutable lists avoid `nonlocal`.

### 3. Classes are often clearer for state.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Enclosing Scope | Where it points |
| global Keyword | For module variables |
| Closures | Typical use |
| Variable Lifetime | State kept alive |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `nonlocal` in closures.
- [ ] I know when a class is clearer.
