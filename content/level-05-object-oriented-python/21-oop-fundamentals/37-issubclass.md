---
title: "issubclass()"
type: python-function
level: 5
topic: 21
tags: [issubclass]
---

## 1. What is it?

**`issubclass(cls, parent)` returns `True` if `cls` is the same as, or inherits from, `parent`. Unlike `isinstance`, it compares two classes, not an object and a class.**

```python
class Animal: pass
class Dog(Animal): pass

print(issubclass(Dog, Animal), issubclass(Animal, Dog), issubclass(Dog, Dog))
```

```text
True False True
```

---

## 2. Why does it exist?

You sometimes handle classes themselves (plug-ins, serializers, factories) and need to know how they relate before you create objects.

---

## 3. When should I use it?

Use it when you have a class (not an instance), for example to select all plug-in classes that extend a base or to check a class argument.

---

## 4. How does it work?

### A class is a subclass of itself

```python
print(issubclass(int, int), issubclass(bool, int), issubclass(int, bool))
```

```text
True True False
```

### Tuples and ABCs

```python
from collections.abc import Sequence, Iterable
print(issubclass(list, (tuple, list)), issubclass(list, Sequence), issubclass(str, Iterable))
```

```text
True True True
```

### Virtual subclasses

ABCs can register classes that do not inherit from them:

```python
from abc import ABC
class Drawable(ABC): pass
class Sprite: pass
Drawable.register(Sprite)
print(issubclass(Sprite, Drawable), Drawable in Sprite.__mro__)
```

```text
True False
```

### Finding subclasses

```python
print([c.__name__ for c in Animal.__subclasses__()])
```

```text
['Dog']
```

---

## 5. Syntax and rules

```python
issubclass(Child, Parent)
issubclass(Child, (A, B))
issubclass(Child, A | B)          # Python 3.10+
```

---

## 6. Parameters and return values

- `cls`: must be a class.
- `classinfo`: a class, tuple of classes, or union.
- Returns `True` or `False`; raises `TypeError` if the first argument is not a class.

---

## 7. My practical examples

### Example 1: Plug-in filter

```python
class Plugin: pass
class CsvPlugin(Plugin): pass
class JsonPlugin(Plugin): pass
class Helper: pass

found = [c.__name__ for c in (CsvPlugin, Helper, JsonPlugin) if issubclass(c, Plugin)]
print(found)
```

```text
['CsvPlugin', 'JsonPlugin']
```

### Example 2: First argument must be a class

```python
issubclass(5, int)
```

```text
TypeError: issubclass() arg 1 must be a class
```

### Example 3: Instance version

```python
print(isinstance(CsvPlugin(), Plugin), issubclass(type(CsvPlugin()), Plugin))
```

```text
True True
```

### Example 4: Practice

Collect every direct and indirect subclass of a base class with a recursive helper using `__subclasses__()`.

---

## 8. Common mistakes

### Mistake 1: Passing an object instead of a class.

`issubclass(Dog(), Animal)` raises `TypeError: issubclass() arg 1 must be a class`. Use `isinstance` for objects.

### Mistake 2: Expecting `False` for the same class.

`issubclass(Dog, Dog)` is `True`. If you need strict parent-only, add `cls is not parent`.

### Mistake 3: Forgetting virtual subclasses.

A class may be a subclass through `register`, even though it is missing from `__mro__`.

### Mistake 4: Using it on typing aliases.

`issubclass(list, list[int])` raises `TypeError`. Use the plain class.

---

## 9. Edge cases

### 1. `__subclasses__()` shows direct children only.

Grandchildren need a recursive walk.

### 2. Weak references inside `__subclasses__()`.

Classes that were deleted may disappear from the list after garbage collection.

### 3. Protocols and `issubclass`.

Non-method `typing.Protocol` classes cannot be used with `issubclass`; runtime-checkable protocols support `isinstance` only partially.

### 4. `__subclasscheck__`.

A metaclass can define it to change what `issubclass` answers.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| isinstance() | Instance check |
| Inheritance | Parent-child links |
| abc Module | Virtual subclasses |
| __mro__ | Search order |
| Protocols | Structural alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `issubclass` with tuples and ABCs.
- [ ] I can list subclasses of a class.
