---
title: "Function Attributes"
type: python-concept
level: 3
topic: 13
tags: [function-attributes]
---

## 1. What is it?

**Function attributes are the data stored on a function object: built-in ones (`__name__`, `__doc__`) and your own.**

```python
def counter():
    counter.calls += 1
    return counter.calls

counter.calls = 0
print(counter(), counter())
```

Output:

```text
1 2
```

---

## 2. Why does it exist?

Because functions are objects, you can attach extra data to them: counters, flags, caches and metadata.

---

## 3. When should I use it?

Use custom attributes for small bits of state or metadata (such as a decorator marking a function). For richer state use a class.

---

## 4. How does it work?

### Built-in attributes

```python
def f(a, b=2):
    """Doc."""
    return a + b

print(f.__name__, f.__qualname__)
print(f.__doc__)
print(f.__module__)
print(f.__defaults__)
print(f.__annotations__)
print(f.__dict__)            # custom attributes
```

### Custom attributes

```python
f.author = "Asha"
f.calls = 0
print(f.__dict__)            # {'author': 'Asha', 'calls': 0}
```

### Decorator that marks functions

```python
def route(path):
    def deco(func):
        func.route = path
        return func
    return deco

@route("/home")
def home():
    return "Home"

print(home.route)
```

### Static variable pattern

```python
def next_id():
    next_id.n += 1
    return next_id.n
next_id.n = 0
```

---

## 5. Syntax and rules

```text
f.attribute = value
f.__dict__
hasattr(f, "x")   getattr(f, "x", default)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Call counter

```python
def work():
    work.count += 1
work.count = 0
work(); work()
print(work.count)
```

### Example 2: Metadata

```python
def task(): pass
task.priority = "high"
print(task.priority)
```

### Example 3: List all

```python
print({k: v for k, v in vars(task).items()})
```

### Example 4: Practice

Write a decorator that counts how many times a function is called using an attribute.

---

## 8. Common mistakes

### Mistake 1: Forgetting to initialise the attribute.

### Mistake 2: Using attributes instead of a class for complex state.

### Mistake 3: Clashing with built-in names.

---

## 9. Edge cases

### 1. `__dict__` holds only custom attributes.

### 2. Methods are bound copies.

### 3. Attributes survive decoration only if copied.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Function Objects | Functions have attributes |
| Function Introspection | Inspect them |
| Decorators | Often set attributes |
| getattr / setattr | Dynamic access |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and set function attributes.
- [ ] I know `__dict__`.
