---
title: "Objects"
type: python-concept
level: 5
topic: 21
tags: [objects]
---

## 1. What is it?

**An object is one concrete thing built from a class. It has an identity, a type and a value (its attributes).**

```python
class Car:
    def __init__(self, brand, speed=0):
        self.brand = brand
        self.speed = speed

c1 = Car("Toyota")
c2 = Car("Honda", 40)
print(c1.brand, c1.speed)
print(c2.brand, c2.speed)
print(c1 is c2)
```

```text
Toyota 0
Honda 40
False
```

`c1` and `c2` come from the same class but are **separate objects**. Changing one does not change the other.

---

## 2. Why does it exist?

A class on its own does nothing. It is the objects that hold real data and do real work. Having many independent objects lets one program handle many users, many files, many shapes, and so on, each with its own state.

---

## 3. When should I use it?

Create objects whenever you need to hold or process one specific "thing": one customer, one connection, one game level. Prefer to create objects **close to where they are needed** and pass them to functions as arguments.

---

## 4. How does it work?

### Every object has three things

| Part | Meaning | How to see it |
|---|---|---|
| **Identity** | A unique id while the object lives | `id(obj)`, `is` |
| **Type** | The class it was made from | `type(obj)` |
| **Value / state** | Its attributes | `obj.__dict__`, `vars(obj)` |

### Variables hold references

A variable is a **name pointing to an object**, not a box containing it.

```python
class Box:
    def __init__(self, items):
        self.items = items

a = Box([1, 2])
b = a                  # same object, second name
b.items.append(3)
print(a.items)
print(a is b)
```

```text
[1, 2, 3]
True
```

`b = a` did not copy anything. Both names point to the same object.

### Making an independent copy

```python
import copy
c = copy.copy(a)               # a new Box, same list inside (shallow)
d = copy.deepcopy(a)           # a new Box, new list inside (deep)
c.items.append(4)
print(a.items, d.items)
```

```text
[1, 2, 3, 4] [1, 2, 3]
```

The shallow copy `c` shares the inner list with `a`; the deep copy `d` does not.

---

## 5. Syntax and rules

```python
obj = ClassName(arg1, arg2)    # create
obj.attribute                  # read
obj.attribute = new_value      # change
obj.method()                   # call
del obj                        # remove the name (object lives while other references exist)
```

Check relationships with `type(obj)`, `isinstance(obj, ClassName)`, `obj is other`, and `obj == other`.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Independent state

```python
class Player:
    def __init__(self, name):
        self.name = name
        self.score = 0

p1, p2 = Player("A"), Player("B")
p1.score += 10
print(p1.score, p2.score)
```

```text
10 0
```

### Example 2: Identity vs equality

```python
x = Player("Z")
y = Player("Z")
print(x == y)       # default == compares identity
print(x is y)
z = x
print(x is z)
```

```text
False
False
True
```

Without `__eq__`, two separate objects are never equal, even with identical data.

### Example 3: Inspecting an object

```python
print(type(p1).__name__)
print(vars(p1))
print(isinstance(p1, Player))
```

```text
Player
{'name': 'A', 'score': 10}
True
```

### Example 4: Practice

Create three `Player` objects, put them in a list and print the name of the highest scorer using `max(players, key=...)`.

---

## 8. Common mistakes

### Mistake 1: Assuming `b = a` makes a copy.

Assignment only copies the **reference**. Both names then control the same object, so a change through one is visible through the other. Use `copy.copy()` or `copy.deepcopy()` when you need a real copy.

### Mistake 2: Using `==` and expecting equal data to match.

By default `==` on custom objects compares identity. Two `Player('Z')` objects are not equal until you define `__eq__` (or use a dataclass). This surprises people moving from comparing lists or strings.

### Mistake 3: Using `is` to compare values.

`is` asks "are these the same object?", not "do they hold the same value?". It works by luck for small integers and some strings, then fails elsewhere. Use `==` for values and `is` only for `None`, `True`, `False` and identity checks.

### Mistake 4: Mutating a shared object through a function argument.

Python passes the reference. If a function changes the object's attributes, the caller's object changes too. This is useful but can cause hidden bugs if you forgot the function modifies its input.

---

## 9. Edge cases

### 1. `id()` can be reused after an object dies.

Two different objects living at different times can have the same `id`. An id is only unique among objects that exist at the same moment.

### 2. Small ints and some strings are cached.

CPython reuses objects for small integers (-5 to 256) and many short strings, so `is` may be `True` for equal values. Never depend on this behaviour.

### 3. An object stays alive while any reference exists.

`del obj` only removes one name. The object is destroyed when its last reference disappears (reference counting), and then `__del__` may run.

### 4. Objects of the same class can have different attributes.

Because attributes are stored per object, one `Player` might have an extra `nickname` while another does not. Normal classes allow this; classes with `__slots__` do not.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Classes | The blueprint |
| Object Identity | `id()` and `is` |
| Object Equality | `==` and `__eq__` |
| Object References | Names pointing to objects |
| copy module | Shallow and deep copies |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain identity, type and value of an object.
- [ ] I can tell a reference copy from a shallow and a deep copy.
