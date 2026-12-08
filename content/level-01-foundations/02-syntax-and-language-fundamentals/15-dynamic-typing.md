---
title: "Dynamic Typing"
type: python-concept
level: 1
topic: 2
tags: [dynamic-typing]
---

## 1. What is it?

**Dynamic typing means Python decides the type of a value while the program is running, and a variable can refer to values of different types at different times.**

```python
x = 5          # x refers to an int
x = "five"     # now x refers to a str
x = [5]        # now x refers to a list
```

You never write `int x = 5` like in some other languages.

---

## 2. Why does it exist?

Dynamic typing makes code short and fast to write. You focus on the idea, not on declaring types.

The trade-off: some mistakes appear only when the code runs.

---

## 3. When should I use it?

It is part of every Python program, so you always use it. Think about it when:

- Writing flexible functions that accept many kinds of input.
- Debugging errors such as `TypeError`.
- Deciding whether to add type hints.

---

## 4. How does it work?

### Types belong to values, not names

```python
value = 10
print(type(value))

value = 2.5
print(type(value))
```

Output:

```text
<class 'int'>
<class 'float'>
```

The **name** `value` has no fixed type. The **object** it points to does.

### Type is checked when an operation happens

```python
def add(a, b):
    return a + b

print(add(2, 3))
print(add("2", "3"))
```

Output:

```text
5
23
```

The same function works with numbers and strings.

### Errors appear at run time

```python
print(add(2, "3"))     # TypeError, but only when this line runs
```

### Type hints are optional help

```python
def add(a: int, b: int) -> int:
    return a + b
```

Hints do not change how Python runs. Tools like `mypy` can read them to find mistakes early.

---

## 5. Syntax and rules

Rules:

1. No type declaration is needed for variables.
2. Use `type(x)` or `isinstance(x, int)` to check at run time.
3. Type hints (`name: str`) are optional and not enforced by Python itself.

---

## 6. Parameters and return values

| Function | Use |
|---|---|
| `type(x)` | Returns the exact type of `x` |
| `isinstance(x, T)` | `True` if `x` is of type `T` (or a subclass) |

---

## 7. My practical examples

### Example 1: A name changing type

```python
item = 100
print(type(item).__name__)

item = "hundred"
print(type(item).__name__)
```

Output:

```text
int
str
```

### Example 2: Flexible function

```python
def double(x):
    return x * 2

print(double(4))
print(double("ha"))
print(double([1, 2]))
```

Output:

```text
8
haha
[1, 2, 1, 2]
```

### Example 3: Catching a type problem

```python
try:
    result = "5" + 5
except TypeError as error:
    print("Problem:", error)
```

### Example 4: Practice

Write a function that prints the type name of whatever you give it, and call it with five different values.

---

## 8. Common mistakes

### Mistake 1: Thinking Python has no types

Every object has a type. It is just checked later.

### Mistake 2: Reusing one name for different types

Legal, but confusing.

### Mistake 3: Believing hints are enforced

`def f(x: int)` still accepts a string unless you check yourself.

---

## 9. Edge cases

### 1. Errors can hide in rarely-run code

A type bug inside an unused branch stays hidden until that branch runs.

### 2. Implicit conversions are limited

Python converts `int` to `float` in `1 + 2.5`, but not `int` to `str`.

### 3. Testing and hints help

Unit tests and type checkers reduce surprises.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Strong Typing | Python does not mix types silently |
| Duck Typing | Behaviour matters more than type |
| Type hints | Optional annotations |
| type() / isinstance() | Check types at run time |
| Static typing | Types checked before running (other languages) |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain dynamic typing with an example.
- [ ] I can use `type()` and `isinstance()`.
- [ ] I understand that hints are optional.
