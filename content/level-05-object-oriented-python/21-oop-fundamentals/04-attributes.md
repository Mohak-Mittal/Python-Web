---
title: "Attributes"
type: python-concept
level: 5
topic: 21
tags: [attributes]
---

## 1. What is it?

**An attribute is a name attached to an object or a class that holds a value or a function.** You read it with the dot: `obj.name`.

```python
class Cat:
    kind = "pet"                 # class attribute

    def __init__(self, name):
        self.name = name         # instance attribute

tom = Cat("Tom")
print(tom.name, tom.kind)
```

```text
Tom pet
```

Attributes come in two main families: **instance attributes** (one copy per object) and **class attributes** (one copy shared by all objects). Methods are attributes too; they just happen to be functions.

---

## 2. Why does it exist?

Attributes are how an object remembers things. Without them an object would have no state and a class would be just a bag of functions.

---

## 3. When should I use it?

Use an attribute for any piece of information that belongs to an object (a user's email) or to a class as a whole (a tax rate). Use a method when the value must be calculated each time or needs a side effect.

---

## 4. How does it work?

### Where attributes live

Most objects store attributes in a dictionary called `__dict__`.

```python
class Cat:
    kind = "pet"
    def __init__(self, name):
        self.name = name

tom = Cat("Tom")
print(tom.__dict__)
print("kind" in Cat.__dict__)
```

```text
{'name': 'Tom'}
True
```

### Lookup order (simplified)

When you write `tom.kind`, Python looks:

1. In the **object's own** `__dict__`.
2. In the **class** (`Cat.__dict__`).
3. In the **parent classes**, following the MRO.
4. If nothing is found: `AttributeError` (after trying `__getattr__` if defined).

### Reading, writing, deleting

```python
tom.age = 3            # create
tom.age += 1           # update
print(tom.age)
del tom.age            # delete
print(hasattr(tom, "age"))
```

```text
4
False
```

Writing `tom.kind = "wild"` creates an **instance** attribute that hides the class one; it does not change the class.

---

## 5. Syntax and rules

```python
obj.attr                  # read
obj.attr = value          # create or update
del obj.attr              # delete
getattr(obj, "attr", default)
setattr(obj, "attr", value)
hasattr(obj, "attr")
delattr(obj, "attr")
vars(obj)                 # same as obj.__dict__
```

Attribute names are normal identifiers. Names starting with `_` or `__` have special conventions (see Protected Naming and Name Mangling).

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Read, change, delete

```python
class Book:
    def __init__(self, title):
        self.title = title

b = Book("Dune")
b.pages = 412
print(b.title, b.pages)
b.pages = 500
del b.title
print(vars(b))
```

```text
Dune 412
{'pages': 500}
```

### Example 2: Shadowing a class attribute

```python
class Tax:
    rate = 0.10

a, b = Tax(), Tax()
a.rate = 0.20
print(a.rate, b.rate, Tax.rate)
```

```text
0.2 0.1 0.1
```

### Example 3: Missing attribute

```python
b2 = Book("Emma")
print(b2.author)
```

```text
AttributeError: 'Book' object has no attribute 'author'
```

```python
print(getattr(b2, "author", "unknown"))
```

```text
unknown
```

### Example 4: Practice

Make a `Laptop` class with `brand` and `ram`. Add an attribute `price` after creating the object, then print `vars(laptop)`.

---

## 8. Common mistakes

### Mistake 1: Misspelling an attribute when assigning.

`self.nmae = name` happily creates a new attribute called `nmae`, and `self.name` later raises `AttributeError`. Python will not warn you at assignment time. Use an editor with linting or `__slots__` to catch this.

### Mistake 2: Expecting `obj.attr = x` to change the class attribute.

Assigning through the object always creates or updates an **instance** attribute. To change the shared value, assign through the class: `Tax.rate = 0.15`.

### Mistake 3: Forgetting `self.` inside methods.

Inside `__init__`, `name = name` only sets a local variable that vanishes. You need `self.name = name`. The object stays empty and later access fails.

### Mistake 4: Using attributes that are not set on every path.

If `__init__` only sets `self.discount` inside an `if`, objects created on the other path have no such attribute. Set a default for every attribute in `__init__`.

---

## 9. Edge cases

### 1. Methods are attributes.

`obj.method` returns a *bound method* object. You can store it in a variable and call it later, and it remembers the object it came from.

### 2. Attributes can be created at any time.

You can add attributes after construction or even from outside the class. This is flexible but makes code harder to read, so set all attributes in `__init__`.

### 3. `__dict__` is not always there.

Classes that define `__slots__` have no per-object `__dict__`. Built-in types like `int` also do not allow new attributes.

### 4. Class attributes can be reached through objects.

`obj.rate` finds `Tax.rate` if the object has no own `rate`. Reading is shared, but assignment is not, which causes the shadowing surprise above.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Instance Attributes | Per-object values |
| Class Attributes | Shared values |
| Attribute Lookup | The full search order |
| __dict__ | Where attributes are stored |
| getattr() | Read by name |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain instance vs class attributes with an example.
- [ ] I can use `getattr`, `setattr`, `hasattr` and `vars`.
