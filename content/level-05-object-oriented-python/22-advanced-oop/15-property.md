---
title: "@property"
type: python-concept
level: 5
topic: 22
tags: [property]
---

## 1. What is it?

**`@property` is a decorator that turns a method into a read-only attribute: you access it without parentheses.**

```python
class Person:
    def __init__(self, first, last):
        self.first, self.last = first, last

    @property
    def full_name(self):
        return f"{self.first} {self.last}"

p = Person("Asha", "Rao")
print(p.full_name)
```

```text
Asha Rao
```

---

## 2. Why does it exist?

Some values are derived from other data. A property keeps them always correct and lets callers use a simple attribute style instead of calling a method.

---

## 3. When should I use it?

Use it for cheap, side-effect-free values derived from the object's state (full name, area, total). Use a method when the action is slow, has side effects, or takes arguments.

---

## 4. How does it work?

### The decorator in plain words

```python
@property
def full_name(self): ...
```

is the same as:

```python
def full_name(self): ...
full_name = property(full_name)
```

### Always up to date

```python
p.first = "Meera"
print(p.full_name)
```

```text
Meera Rao
```

### With a docstring

The docstring of the getter becomes the property's doc:

```python
class T:
    @property
    def x(self):
        """The x value."""
        return 1
print(T.x.__doc__)
```

```text
The x value.
```

### Property vs method

| Use | Property | Method |
|---|---|---|
| Looks like | `obj.area` | `obj.area()` |
| Takes arguments | no | yes |
| Cheap and pure | yes | either |

---

## 5. Syntax and rules

```python
class C:
    @property
    def name(self):
        return ...
```

The property has no setter by default, so it is read-only.

---

## 6. Parameters and return values

- The decorated function takes only `self`.
- Returns the value that appears as the attribute.

---

## 7. My practical examples

### Example 1: Computed total

```python
class Cart:
    def __init__(self): self.items = []
    def add(self, name, price): self.items.append((name, price))
    @property
    def total(self): return sum(p for _, p in self.items)

c = Cart()
c.add("pen", 10); c.add("book", 90)
print(c.total)
```

```text
100
```

### Example 2: Read-only protection

```python
c.total = 5
```

```text
AttributeError: property 'total' of 'Cart' object has no setter
```

### Example 3: Property on a class

```python
print(type(Cart.total).__name__)
```

```text
property
```

### Example 4: Practice

Create `Triangle(a, b, c)` with a `perimeter` property and an `is_equilateral` property.

---

## 8. Common mistakes

### Mistake 1: Adding parentheses.

`p.full_name()` fails with `TypeError: 'str' object is not callable` because the property already returned a string.

### Mistake 2: Writing slow code in a property.

People expect attribute access to be fast. Network calls in a property cause surprising delays.

### Mistake 3: Changing state in a getter.

A getter that modifies the object makes debugging very hard. Keep it pure.

### Mistake 4: Expecting it to accept arguments.

Properties take no arguments. Use a normal method when you need parameters.

---

## 9. Edge cases

### 1. Documented once.

Only the first decorated function's docstring is used for the property.

### 2. Class-level access.

`Class.name` returns the property object, which is how tools find them.

### 3. Works with inheritance.

Child classes inherit the property; override it by defining a new one.

### 4. Name clashes.

Do not store a value under the same name in `__init__`; it would try to use the property's setter (and fail if none exists).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Properties | Full picture |
| Property Setters | Writing |
| Property Deleters | Deleting |
| Instance Methods | Alternative |
| functools | `cached_property` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write computed read-only properties.
- [ ] I can decide between a property and a method.
