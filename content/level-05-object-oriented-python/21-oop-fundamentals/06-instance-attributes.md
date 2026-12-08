---
title: "Instance Attributes"
type: python-concept
level: 5
topic: 21
tags: [instance-attributes]
---

## 1. What is it?

**An instance attribute is data that belongs to one specific object.** It is usually created in `__init__` with `self.name = value`.

```python
class User:
    def __init__(self, name, email):
        self.name = name
        self.email = email

u1 = User("Asha", "a@x.com")
u2 = User("Ravi", "r@x.com")
print(u1.name, u2.name)
```

```text
Asha Ravi
```

Every object gets its own copy, so changing `u1.name` never changes `u2.name`.

---

## 2. Why does it exist?

Objects of the same class need different data (different users, different orders). Instance attributes provide that per-object state.

---

## 3. When should I use it?

Use an instance attribute for anything that can differ between objects or that changes over time (balance, position, status). Put values that are the same for all objects in a class attribute instead.

---

## 4. How does it work?

### Storage

Instance attributes live in the object's `__dict__`:

```python
class User:
    def __init__(self, name):
        self.name = name

u = User("Asha")
print(u.__dict__)
u.__dict__["age"] = 30
print(u.age)
```

```text
{'name': 'Asha'}
30
```

### Mutable defaults inside `__init__` are safe

Because `__init__` runs for every new object, a list created there is brand new each time:

```python
class Team:
    def __init__(self):
        self.members = []

t1, t2 = Team(), Team()
t1.members.append("A")
print(t1.members, t2.members)
```

```text
['A'] []
```

### Setting from outside

Attributes can be added or changed from outside the class, but it is better to set everything in `__init__` so a reader sees the full shape of the object.

---

## 5. Syntax and rules

```python
class C:
    def __init__(self, a, b=0):
        self.a = a          # required
        self.b = b          # optional with default
        self.c = []         # fresh mutable value per object
```

Only names assigned on `self` (or on the object) are instance attributes. Plain local variables in a method are not.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Independent copies

```python
class Counter:
    def __init__(self, start=0):
        self.value = start

a, b = Counter(), Counter(10)
a.value += 1
print(a.value, b.value)
```

```text
1 10
```

### Example 2: Derived attribute set in init

```python
class Circle:
    def __init__(self, r):
        self.r = r
        self.area = 3.14159 * r * r

c = Circle(2)
c.r = 10
print(c.area)
```

```text
12.56636
```

`area` was calculated once and is now out of date. A property (later in this level) fixes this.

### Example 3: List all

```python
print(vars(c))
for k, v in vars(c).items():
    print(k, "->", v)
```

```text
{'r': 10, 'area': 12.56636}
r -> 10
area -> 12.56636
```

### Example 4: Practice

Build a `Student` with `name` and `marks` (a list). Create two students and add a mark to only one.

---

## 8. Common mistakes

### Mistake 1: Forgetting `self.` when storing.

`name = name` inside `__init__` just creates a local variable. The object ends up with no `name` attribute. Always write `self.name = name`.

### Mistake 2: Using a mutable default parameter.

`def __init__(self, items=[])` creates the list **once** when the function is defined, so all objects share it. Use `items=None` and then `self.items = items if items is not None else []`.

### Mistake 3: Storing a calculated value that later goes stale.

If `area` is calculated in `__init__` and `r` changes later, `area` stays old. Calculate on demand using a method or `@property`.

### Mistake 4: Creating attributes in random methods.

Setting `self.total` for the first time inside `calculate()` means the attribute does not exist until that method runs. Reading it earlier gives `AttributeError`. Initialise everything in `__init__`.

---

## 9. Edge cases

### 1. Instance attributes hide class attributes of the same name.

If both exist, the instance value wins on lookup. `del obj.attr` removes the instance one and the class value shows again.

### 2. Two names can point to one mutable value.

`self.items = items` stores the *same* list that the caller passed in. Later changes by the caller change your object. Use `list(items)` to keep your own copy.

### 3. Attributes can be removed.

`del obj.name` deletes it. After that, reading `obj.name` raises `AttributeError` unless a class attribute with that name exists.

### 4. `__slots__` can forbid new names.

A class with `__slots__ = ('a', 'b')` has no `__dict__`, so assigning `obj.c = 1` raises `AttributeError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Attributes | The general idea |
| Class Attributes | Shared values |
| __init__() | Where they are usually created |
| __dict__ | Where they live |
| __slots__ | Restrict them |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and update instance attributes safely.
- [ ] I can explain the mutable-default problem.
