---
title: "Function Introspection"
type: python-concept
level: 3
topic: 13
tags: [function-introspection]
---

## 1. What is it?

**Function introspection means examining a function at run time: its name, parameters, defaults, docstring, source and more.**

```python
def greet(name, greeting="Hello"):
    """Say hello."""
    return f"{greeting}, {name}"

print(greet.__name__)
print(greet.__doc__)
print(greet.__defaults__)
print(greet.__code__.co_varnames)
```

Output:

```text
greet
Say hello.
('Hello',)
('name', 'greeting')
```

---

## 2. Why does it exist?

Tools such as debuggers, test frameworks, web frameworks and documentation generators rely on introspection.

---

## 3. When should I use it?

Use it to build decorators, plugins, automatic documentation, validators and debugging helpers.

---

## 4. How does it work?

### Handy tools

```python
import inspect

print(inspect.signature(greet))              # (name, greeting='Hello')
print(inspect.getsource(greet))              # source code (needs the .py file)
print(inspect.isfunction(greet), callable(greet))
print(inspect.getdoc(greet))
print(greet.__module__)
```

### Code object

```python
code = greet.__code__
print(code.co_name, code.co_argcount, code.co_filename)
```

### Dir

```python
print([a for a in dir(greet) if not a.startswith("_")])
```

### Annotations and kinds

```python
print(greet.__annotations__)
for p in inspect.signature(greet).parameters.values():
    print(p.name, p.kind, p.default)
```

---

## 5. Syntax and rules

```text
function.__name__   __doc__   __defaults__   __code__
inspect.signature(f)   inspect.getsource(f)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Describe a function

```python
def describe(f):
    return f"{f.__name__}{inspect.signature(f)}"
print(describe(greet))
```

### Example 2: Count parameters

```python
print(greet.__code__.co_argcount)
```

### Example 3: Is callable

```python
print(callable(len), callable(5))
```

### Example 4: Practice

Write a helper that lists the required parameters of any function.

---

## 8. Common mistakes

### Mistake 1: Using `getsource` on built-ins or REPL code (may fail).

### Mistake 2: Relying on private attributes.

### Mistake 3: Introspecting when simple code would do.

---

## 9. Edge cases

### 1. Built-ins have no `__code__`.

### 2. Decorated functions may hide the original details (use `functools.wraps`).

### 3. `inspect` works on methods and classes too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| inspect.signature() | Parameters |
| Function Attributes | `__dict__` and more |
| Function Objects | What you examine |
| functools.wraps | Keep metadata |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can inspect functions with `inspect`.
- [ ] I know common function attributes.
