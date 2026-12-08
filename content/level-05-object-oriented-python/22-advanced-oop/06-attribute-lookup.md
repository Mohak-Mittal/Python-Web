---
title: "Attribute Lookup"
type: python-concept
level: 5
topic: 22
tags: [attribute-lookup]
---

## 1. What is it?

**Attribute lookup is the step-by-step search Python performs when you write `obj.name`. It decides which value or method you get.**

```python
class A:
    x = "class value"
    def __init__(self):
        self.y = "instance value"

a = A()
print(a.x, a.y)
```

```text
class value instance value
```

---

## 2. Why does it exist?

Knowing the order explains shadowing, inheritance, properties, why methods bind, and many surprises. It is the rule book behind the dot.

---

## 3. When should I use it?

Study it when attributes seem to "disappear", when properties and instance values clash, or when you write `__getattr__`, descriptors or metaclasses.

---

## 4. How does it work?

### The simplified order for `obj.name`

1. Find `name` on the type and its parents (the MRO).
2. If it is a **data descriptor** (has `__set__` or `__delete__`, like a property), use it.
3. Otherwise, look in `obj.__dict__`.
4. Otherwise, use the class attribute found in step 1 (functions become bound methods here).
5. If nothing found, call `__getattr__(name)` if defined, else raise `AttributeError`.

The first step is done by `type(obj).__getattribute__` (that is `object.__getattribute__` by default).

### Demonstration

```python
class Demo:
    shared = "class"
    @property
    def prop(self): return "from property"

d = Demo()
d.__dict__["prop"] = "from instance dict"
d.__dict__["shared"] = "from instance dict"
print(d.prop)
print(d.shared)
```

```text
from property
from instance dict
```

The property is a data descriptor, so it wins over the instance dict. The plain class attribute loses to the instance dict.

### Class attribute lookup

For `Class.name` Python checks the metaclass for data descriptors, then the class MRO, then the metaclass.

### The fallback

```python
class Lazy:
    def __getattr__(self, name):
        return f"<missing {name}>"

print(Lazy().anything)
```

```text
<missing anything>
```

---

## 5. Syntax and rules

```python
obj.name                           # normal lookup
object.__getattribute__(obj, "n")  # the default algorithm
type(obj).__mro__                  # where class attributes are searched
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Shadowing

```python
class Config:
    debug = False
c = Config()
print(c.debug)
c.debug = True
print(c.debug, Config.debug)
del c.debug
print(c.debug)
```

```text
False
True False
False
```

### Example 2: Inheritance path

```python
class Base:
    greeting = "base"
class Child(Base): pass
print(Child().greeting, "greeting" in vars(Child))
```

```text
base False
```

### Example 3: Methods become bound

```python
class T:
    def m(self): return "m"
t = T()
print(type(T.m).__name__, type(t.m).__name__)
```

```text
function method
```

### Example 4: Practice

Make a class with a class attribute, an instance attribute and a property all named `value`, and predict which one `obj.value` returns.

---

## 8. Common mistakes

### Mistake 1: Forgetting that instance values hide class values.

`obj.attr = 1` never changes the class attribute; it creates a new instance attribute that hides it.

### Mistake 2: Using `__getattr__` when `__getattribute__` is needed.

`__getattr__` runs only when normal lookup **fails**. To intercept every access you must override `__getattribute__` (carefully).

### Mistake 3: Recursing inside `__getattribute__`.

Writing `self.x` inside it calls the method again forever. Use `object.__getattribute__(self, name)` or `super()`.

### Mistake 4: Expecting instance dict to beat a property.

Data descriptors (such as properties) are checked before the instance dict, so stored values with the same name are ignored.

---

## 9. Edge cases

### 1. Special methods skip instance lookup.

Python finds `__len__`, `__add__` etc. on the **type**, not on the instance, so `obj.__len__ = lambda: 3` does not change `len(obj)`.

### 2. Slots remove the instance dict.

With `__slots__`, values live in slot descriptors on the class instead of in `__dict__`.

### 3. Class lookup also uses the metaclass.

`Class.attr` may be provided by the metaclass if the class itself has no such name.

### 4. `__dir__` only affects `dir()`.

It lists names for tab completion but does not change lookup.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __dict__ | Where instance values live |
| Properties | Data descriptors |
| __getattr__() | Fallback |
| __getattribute__() | Full interception |
| Method Resolution Order | Class search |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can describe the lookup order from memory.
- [ ] I can explain shadowing and data descriptors.
