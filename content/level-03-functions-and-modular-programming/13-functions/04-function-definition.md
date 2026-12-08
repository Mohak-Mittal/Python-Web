---
title: "Function Definition"
type: python-concept
level: 3
topic: 13
tags: [function-definition]
---

## 1. What is it?

**Function definition is the `def` statement that creates a function and gives it a name.**

```python
def add(a, b):
    return a + b
```

`def` runs when Python reaches it. It creates a function object and binds it to the name `add`.

---

## 2. Why does it exist?

Python needs to know the name, the inputs and the code to run before you can call a function.

---

## 3. When should I use it?

Define functions near the top of a file or inside modules, before the code that calls them runs.

---

## 4. How does it work?

### Steps when Python meets `def`

1. It creates a function object holding the code, the default values and the annotations.
2. It binds the name to that object in the current scope.
3. The **body does not run** until you call the function.

```python
def show():
    print("body runs only when called")

print("before call")
show()
```

Output:

```text
before call
body runs only when called
```

### Definition happens at run time

```python
if True:
    def f():
        return "yes"
else:
    def f():
        return "no"
print(f())          # yes
```

### Order matters for calls

```python
# hello()           # NameError (not defined yet)
def hello():
    print("hi")
hello()
```

Functions can call functions defined later, as long as both exist when the call actually runs.

### Empty body

```python
def todo():
    pass
```

---

## 5. Syntax and rules

```text
def name(parameter_list):
    body
```

Rules: the header ends with `:`, the body is indented, the name follows identifier rules.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Simple

```python
def square(n):
    return n * n
print(square(6))
```

### Example 2: Calls a later function

```python
def a():
    return b() + 1

def b():
    return 10

print(a())
```

### Example 3: Check the object

```python
print(type(square).__name__, square.__name__)
```

### Example 4: Practice

Define three functions with `pass` bodies, then fill one in.

---

## 8. Common mistakes

### Mistake 1: Forgetting the colon.

### Mistake 2: Calling before defining.

### Mistake 3: Wrong indentation of the body.

---

## 9. Edge cases

### 1. Redefining a name replaces the old function.

### 2. Defaults are evaluated once at definition time.

### 3. `def` can appear inside `if`, loops and other functions.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Function Calling | Running it |
| Default Arguments | Evaluated at definition |
| Function Objects | What `def` makes |
| Nested Functions | `def` inside `def` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write `def` statements correctly.
- [ ] I know the body runs only on a call.
