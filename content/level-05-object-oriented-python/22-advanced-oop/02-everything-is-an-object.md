---
title: "Everything is an Object"
type: python-concept
level: 5
topic: 22
tags: [everything-is-an-object]
---

## 1. What is it?

**In Python every value is an object, including numbers, strings, functions, classes, modules and even types themselves.**

```python
def hello():
    return "hi"

for thing in (5, "text", hello, int, len):
    print(type(thing).__name__, "-", isinstance(thing, object))
```

```text
int - True
str - True
function - True
type - True
builtin_function_or_method - True
```

---

## 2. Why does it exist?

Because everything follows the same rules, you can pass functions to functions, store classes in lists, and add attributes to many objects. This uniformity is what makes tools like decorators and metaprogramming possible.

---

## 3. When should I use it?

Use it whenever you treat code as data: callbacks, dispatch tables, factories, decorators, plug-in registries.

---

## 4. How does it work?

### Functions are objects

```python
def square(x): return x * x
ops = {"sq": square, "neg": lambda x: -x}
print(ops["sq"](5), ops["neg"](5))
print(square.__name__, square.__class__.__name__)
square.note = "I can have attributes"
print(square.note)
```

```text
25 -5
square function
I can have attributes
```

### Classes are objects

```python
class Dog: pass
kinds = [Dog, int, str]
print([k.__name__ for k in kinds])
print(type(Dog), isinstance(Dog, type))
```

```text
['Dog', 'int', 'str']
<class 'type'> True
```

### Methods on literals

```python
print((255).bit_length(), "abc".upper(), (3.5).is_integer())
```

```text
8 ABC False
```

### Even `type` is an object

```python
print(type(type), isinstance(type, object))
```

```text
<class 'type'> True
```

---

## 5. Syntax and rules

```python
callable_obj = some_function          # no parentheses: the object itself
result = some_function()              # with parentheses: call it
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Pass functions around

```python
def apply(f, value):
    return f(value)

print(apply(str.upper, "abc"), apply(len, [1, 2, 3]))
```

```text
ABC 3
```

### Example 2: Store a class and build objects later

```python
registry = {"dog": Dog}
obj = registry["dog"]()
print(type(obj).__name__)
```

```text
Dog
```

### Example 3: Everything has an id and a type

```python
for x in (None, True, 3.14, [1], len):
    print(type(x).__name__)
```

```text
NoneType
bool
float
list
builtin_function_or_method
```

### Example 4: Practice

Create a dictionary mapping `"+"`, `"-"` to functions from `operator` and use it to build a mini calculator.

---

## 8. Common mistakes

### Mistake 1: Calling a function when you wanted to pass it.

`apply(square(), 3)` calls `square` first and fails. Pass `square` without parentheses.

### Mistake 2: Assuming you can add attributes to everything.

Functions allow it, but `int`, `str` and objects with `__slots__` do not. `(5).x = 1` raises `AttributeError`.

### Mistake 3: Thinking `None` is nothing.

`None` is a real object (the only instance of `NoneType`). You can store it, pass it and compare it with `is`.

### Mistake 4: Mixing up a class and its instance.

`Dog` is an object of type `type`; `Dog()` is an object of type `Dog`.

---

## 9. Edge cases

### 1. Integer literals need care with attribute access.

`5.bit_length()` is a syntax error because of the decimal point; write `(5).bit_length()` or `5 .bit_length()`.

### 2. Modules are objects.

`import math` gives you a module object with attributes like `math.pi`.

### 3. Even exceptions and tracebacks are objects.

That is why you can catch an exception as `e` and read `e.args`.

### 4. Operators map to methods.

`3 + 4` calls `int.__add__`, so your own classes can join in with `__add__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Python Object Model | The big picture |
| Functions | First-class objects |
| Classes | Objects of type `type` |
| Decorators | Wrap function objects |
| Metaclasses | Classes of classes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can store and pass functions and classes as values.
- [ ] I can explain why modules and types are objects too.
