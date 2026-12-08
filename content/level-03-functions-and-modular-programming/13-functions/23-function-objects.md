---
title: "Function Objects"
type: python-concept
level: 3
topic: 13
tags: [function-objects]
---

## 1. What is it?

**In Python, a function is an object. It has a type, attributes and can be stored, passed and returned like any value.**

```python
def hello():
    return "hi"

print(type(hello))
print(hello.__name__)
f = hello
print(f())
```

Output:

```text
<class 'function'>
hello
hi
```

---

## 2. Why does it exist?

Treating functions as objects enables callbacks, decorators, dispatch tables and functional programming.

---

## 3. When should I use it?

Use it to store functions in lists or dicts, pass them as arguments and return them from other functions.

---

## 4. How does it work?

### What you can do

```python
def square(x): return x * x

funcs = [square, abs, str]               # in a list
table = {"sq": square}                   # in a dict
print(table["sq"](5))
print(callable(square))                  # True

def apply(f, v):                          # pass as argument
    return f(v)

square.note = "demo"                      # add attributes
print(square.note)
```

### Useful attributes

| Attribute | Meaning |
|---|---|
| `__name__` | Function name |
| `__doc__` | Docstring |
| `__defaults__` | Default values tuple |
| `__code__` | Code object |
| `__annotations__` | Annotations |
| `__module__` | Module name |
| `__dict__` | Custom attributes |
| `__closure__` | Closure cells |

### Identity and equality

```python
g = square
print(g is square)       # True
```

---

## 5. Syntax and rules

```text
f = function_name        # no brackets
callable(f)
f.__name__
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Dispatch table

```python
ops = {"+": lambda a, b: a + b, "-": lambda a, b: a - b}
print(ops["+"](2, 3))
```

### Example 2: List of functions

```python
for fn in (len, str.upper):
    print(fn("abc"))
```

### Example 3: Attributes

```python
def f(): pass
f.calls = 0
f.calls += 1
print(f.calls)
```

### Example 4: Practice

Build a dictionary mapping menu choices to functions.

---

## 8. Common mistakes

### Mistake 1: Calling instead of referencing (`f()` vs `f`).

### Mistake 2: Overwriting a function name.

### Mistake 3: Storing the result when you wanted the function.

---

## 9. Edge cases

### 1. Functions are hashable and comparable by identity.

### 2. Lambdas are function objects too.

### 3. Methods are functions bound to instances.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| First-Class Functions | Concept |
| Higher-Order Functions | Using them |
| Function Attributes | Custom data |
| Function Introspection | Inspect objects |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I treat functions as objects.
- [ ] I can use dispatch tables.
