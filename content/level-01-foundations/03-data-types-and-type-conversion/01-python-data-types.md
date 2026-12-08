---
title: "Python Data Types"
type: python-concept
level: 1
topic: 3
tags: [python-data-types]
---

## 1. What is it?

**A data type tells Python what kind of value something is and what you can do with it.**

For example, `10` is a whole number, `"hello"` is text and `[1, 2, 3]` is a collection. Each kind has its own rules and tools.

```python
print(type(10))
print(type("hello"))
print(type([1, 2, 3]))
```

Output:

```text
<class 'int'>
<class 'str'>
<class 'list'>
```

---

## 2. Why does it exist?

Computers must know how to treat a value. Should `+` add numbers or join text? Should the value be stored as a number or as characters? Data types answer these questions.

---

## 3. When should I use it?

You think about data types whenever you:

- Choose how to store information (a list or a dictionary?).
- Get a `TypeError`.
- Convert input from the user.
- Decide if a value can be changed after creation.

---

## 4. How does it work?

### The built-in types

| Group | Types |
|---|---|
| Numbers | `int`, `float`, `complex` |
| Truth values | `bool` |
| Text | `str` |
| Sequences | `list`, `tuple`, `range` |
| Mappings | `dict` |
| Sets | `set`, `frozenset` |
| Binary | `bytes`, `bytearray`, `memoryview` |
| Nothing | `NoneType` |

### Everything is an object

Every value in Python is an object with a type. You can ask:

```python
x = 3.5
print(type(x))
print(isinstance(x, float))
```

Output:

```text
<class 'float'>
True
```

### Mutable and immutable

- **Immutable** types cannot be changed after they are made: `int`, `float`, `str`, `tuple`, `frozenset`, `bytes`.
- **Mutable** types can be changed: `list`, `dict`, `set`, `bytearray`.

---

## 5. Syntax and rules

Check types with:

```python
type(value)
isinstance(value, int)
isinstance(value, (int, float))     # either type
```

Create values using literals (`5`, `"a"`, `[1]`) or constructors (`int("5")`, `list("abc")`).

---

## 6. Parameters and return values

| Function | Returns |
|---|---|
| `type(x)` | The class of `x` |
| `isinstance(x, T)` | `True` or `False` |

---

## 7. My practical examples

### Example 1: Meet the types

```python
values = [10, 3.14, "text", True, None, [1], (1,), {"a": 1}, {1, 2}]

for v in values:
    print(repr(v), "->", type(v).__name__)
```

Output:

```text
10 -> int
3.14 -> float
'text' -> str
True -> bool
None -> NoneType
[1] -> list
(1,) -> tuple
{'a': 1} -> dict
{1, 2} -> set
```

### Example 2: Choose the right type

```python
student = {"name": "Asha", "marks": [80, 90]}
print(student["marks"][1])
```

### Example 3: Same operator, different types

```python
print(2 + 3)
print("2" + "3")
print([2] + [3])
```

Output:

```text
5
23
[2, 3]
```

### Example 4: Practice

Write one value for each built-in type and print its type name.

---

## 8. Common mistakes

### Mistake 1: Treating text numbers as numbers

`"5" + "5"` is `"55"`, not `10`.

### Mistake 2: Using a list when a dictionary fits better

Pick the structure that matches the data.

### Mistake 3: Forgetting `NoneType`

A function with no `return` gives `None`.

---

## 9. Edge cases

### 1. `bool` is a subclass of `int`

`isinstance(True, int)` is `True`.

### 2. Types are objects themselves

`type(int)` is `type`.

### 3. `type()` ignores inheritance

Prefer `isinstance()` for checks.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Mutable Data Types | Can change in place |
| Immutable Data Types | Cannot change in place |
| type() | Gets the type of a value |
| isinstance() | Checks a type safely |
| Type Conversion | Changing from one type to another |
| Type Hierarchy | How types relate to each other |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can name all the main built-in types.
- [ ] I can use `type()` and `isinstance()`.
- [ ] I can pick a suitable type for given data.
