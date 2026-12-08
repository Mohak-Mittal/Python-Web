---
title: "isinstance()"
type: python-function
level: 1
topic: 3
tags: [isinstance]
---

## 1. What is it?

**`isinstance()` is a built-in function that checks whether an object is of a certain type (or a subclass of it).**

```python
print(isinstance(5, int))
print(isinstance("hi", str))
print(isinstance(5, str))
```

Output:

```text
True
True
False
```

---

## 2. Why does it exist?

Programs sometimes need to react differently to different kinds of data. `isinstance()` is the safe, recommended way to ask "is this object of this kind?" because it understands inheritance.

---

## 3. When should I use it?

Use it to:

- Validate function inputs.
- Choose different actions for different types.
- Check for several types at once.
- Check for abstract kinds like `Iterable` or `Mapping`.

---

## 4. How does it work?

### Basic check

```python
x = 3.5
if isinstance(x, float):
    print("It is a float")
```

### Several types at once

```python
value = 10
print(isinstance(value, (int, float)))
```

Pass a tuple of types.

### Inheritance

```python
class Animal: pass
class Dog(Animal): pass

pet = Dog()
print(isinstance(pet, Dog))
print(isinstance(pet, Animal))
print(isinstance(pet, object))
```

Output:

```text
True
True
True
```

### Surprise: bool and int

```python
print(isinstance(True, int))
```

Output:

```text
True
```

### Abstract types

```python
from collections.abc import Iterable

print(isinstance([1, 2], Iterable))
print(isinstance(5, Iterable))
```

Output:

```text
True
False
```

---

## 5. Syntax and rules

```text
isinstance(object, classinfo)
```

- `classinfo` can be a class, a tuple of classes, or a union like `int | str` (Python 3.10+).
- Returns `True` or `False`.

---

## 6. Parameters and return values

| Argument | Meaning |
|---|---|
| `object` | The value to test |
| `classinfo` | A class, tuple of classes or union |

There is also `issubclass(cls, classinfo)` to compare classes.

---

## 7. My practical examples

### Example 1: Validate input

```python
def double(x):
    if not isinstance(x, (int, float)):
        raise TypeError("Please give a number")
    return x * 2

print(double(4))
```

### Example 2: Flatten nested lists

```python
def flatten(items):
    result = []
    for item in items:
        if isinstance(item, list):
            result.extend(flatten(item))
        else:
            result.append(item)
    return result

print(flatten([1, [2, [3, 4]], 5]))
```

Output:

```text
[1, 2, 3, 4, 5]
```

### Example 3: Union syntax

```python
print(isinstance("a", int | str))
```

### Example 4: Practice

Write a function that sums only the numbers in a mixed list and ignores everything else.

---

## 8. Common mistakes

### Mistake 1: Passing a list instead of a tuple

`isinstance(x, [int, float])` raises `TypeError`. Use `(int, float)`.

### Mistake 2: Forgetting that bool is an int

Check `bool` first if the difference matters.

### Mistake 3: Overusing type checks

Python often prefers duck typing.

---

## 9. Edge cases

### 1. Virtual subclasses

Abstract base classes can say a class counts as a subtype without inheriting.

### 2. Generic types do not work

`isinstance(x, list[int])` raises `TypeError`.

### 3. Checking for classes

`isinstance(x, type)` is `True` when `x` is itself a class.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| type() | Exact type |
| issubclass() | Compare classes |
| Duck Typing | Behaviour over type |
| collections.abc | Abstract types like Iterable and Mapping |
| Inheritance | Subclass relations |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `isinstance` with a tuple of types.
- [ ] I understand inheritance in checks.
- [ ] I can validate function inputs.
