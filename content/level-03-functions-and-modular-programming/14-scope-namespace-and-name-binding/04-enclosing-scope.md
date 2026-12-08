---
title: "Enclosing Scope"
type: python-concept
level: 3
topic: 14
tags: [enclosing-scope]
---

## 1. What is it?

**Enclosing scope is the scope of an outer function when you have a function inside it.**

```python
def outer():
    message = "hi"
    def inner():
        return message        # found in the enclosing scope
    return inner()

print(outer())
```

---

## 2. Why does it exist?

Inner functions need to use the outer function's variables: this is the basis of closures and decorators.

---

## 3. When should I use it?

Use it for helper functions, closures and function factories.

---

## 4. How does it work?

Python looks for a name in: Local, **Enclosing**, Global, Built-in (LEGB).

```python
x = "global"
def outer():
    x = "enclosing"
    def inner():
        return x              # enclosing wins over global
    return inner()
print(outer())                # enclosing
```

### Changing an enclosing variable needs `nonlocal`

```python
def counter():
    n = 0
    def inc():
        nonlocal n
        n += 1
        return n
    return inc

c = counter()
print(c(), c())               # 1 2
```

### Multiple levels

```python
def a():
    v = 1
    def b():
        def c():
            return v          # two levels up
        return c()
    return b()
```

---

## 5. Syntax and rules

```text
def outer():
    var = ...
    def inner():
        use var
        nonlocal var   # to assign
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Read

```python
def make(x):
    def get():
        return x
    return get
print(make(5)())
```

### Example 2: Update

```python
def acc():
    total = 0
    def add(n):
        nonlocal total
        total += n
        return total
    return add
a = acc()
print(a(1), a(2))
```

### Example 3: Levels

```python
def one():
    v = "one"
    def two():
        def three():
            return v
        return three()
    return two()
print(one())
```

### Example 4: Practice

Write a function with a nested function that uses and updates an enclosing variable.

---

## 8. Common mistakes

### Mistake 1: Assigning without `nonlocal`.

### Mistake 2: Expecting enclosing scope in class bodies.

### Mistake 3: Late binding surprises.

---

## 9. Edge cases

### 1. `nonlocal` needs an existing enclosing variable.

### 2. Class bodies do not create enclosing scopes for methods.

### 3. Enclosing variables are stored in cells.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| nonlocal Keyword | Assign to enclosing |
| Closures | Remember enclosing variables |
| LEGB Rule | Lookup order |
| Cell Variables | Implementation |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use enclosing variables.
- [ ] I know `nonlocal`.
