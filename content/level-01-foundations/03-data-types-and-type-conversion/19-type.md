---
title: "type()"
type: python-function
level: 1
topic: 3
tags: [type]
---

## 1. What is it?

**`type()` is a built-in function that tells you the type (class) of a value.**

```python
print(type(10))
print(type("hi"))
print(type([1, 2]))
```

Output:

```text
<class 'int'>
<class 'str'>
<class 'list'>
```

---

## 2. Why does it exist?

When you debug or explore code, you need to know what kind of object you are dealing with. `type()` answers that quickly.

---

## 3. When should I use it?

Use `type()` to:

- Inspect values while debugging.
- Print the type of a result.
- Compare exact types (rarely).
- Create classes dynamically (advanced).

---

## 4. How does it work?

### One-argument form: the type of an object

```python
x = 3.14
print(type(x))
print(type(x).__name__)       # just the name: float
print(type(x) is float)       # True
```

### Everything has a type, even types

```python
print(type(int))
print(type(type))
```

Output:

```text
<class 'type'>
<class 'type'>
```

### Three-argument form: create a class (advanced)

```python
Point = type("Point", (), {"x": 0, "y": 0})
p = Point()
print(p.x)
```

### `type()` vs `isinstance()`

```python
class Animal: pass
class Dog(Animal): pass

d = Dog()
print(type(d) == Animal)          # False
print(isinstance(d, Animal))      # True
```

`type()` checks the exact class. `isinstance()` also accepts subclasses, so it is usually better for checks.

---

## 5. Syntax and rules

```text
type(object)
type(name, bases, dict)
```

Rules:

1. With one argument, returns the object's class.
2. With three arguments, creates a new class.
3. Use `type(x).__name__` for a short text name.

---

## 6. Parameters and return values

| Call | Returns |
|---|---|
| `type(5)` | `<class 'int'>` |
| `type(5).__name__` | `"int"` |
| `type("a", (), {})` | A new class named `a` |

---

## 7. My practical examples

### Example 1: Type of many values

```python
for v in (1, 2.0, "3", [4], (5,), {6}, {7: 8}, None):
    print(v, "->", type(v).__name__)
```

### Example 2: Exact type check

```python
value = True
print(type(value) is int)
print(isinstance(value, int))
```

Output:

```text
False
True
```

### Example 3: Choose action by type

```python
def describe(x):
    if isinstance(x, str):
        return "text"
    if isinstance(x, (int, float)):
        return "number"
    return "other"

print(describe("hi"), describe(5), describe([]))
```

### Example 4: Practice

Write a function that prints the type name of every item in a mixed list.

---

## 8. Common mistakes

### Mistake 1: Using `type(x) == list` for general checks

Prefer `isinstance(x, list)`.

### Mistake 2: Confusing the type with its name

`type(5)` is a class; `type(5).__name__` is text.

### Mistake 3: Using `type()` to compare subclasses

It will not match parent classes.

---

## 9. Edge cases

### 1. `bool` is not `int` for `type()`

`type(True) is int` is `False`.

### 2. Metaclasses

The type of a class is `type` unless changed.

### 3. `__class__` is the same as `type(obj)` in most cases

But can be overridden by proxies.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| isinstance() | Safer type check |
| Class | A type defined by code |
| Metaclass | The type of a class |
| Dynamic Typing | Types checked while running |
| __name__ | Short name of a class |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `type()` for inspection.
- [ ] I prefer `isinstance()` for checks.
- [ ] I can get `type(x).__name__`.
