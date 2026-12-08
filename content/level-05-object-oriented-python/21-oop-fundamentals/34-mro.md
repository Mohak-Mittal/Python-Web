---
title: "MRO"
type: python-concept
level: 5
topic: 21
tags: [mro]
---

## 1. What is it?

**`MRO` is the shorthand for the *Method Resolution Order*, and in code it is the `__mro__` attribute (or the `mro()` method) that shows the order for any class.**

```python
class Animal: pass
class Dog(Animal): pass

print(Dog.__mro__)
print(Dog.mro())
```

```text
(<class '__main__.Dog'>, <class '__main__.Animal'>, <class 'object'>)
[<class '__main__.Dog'>, <class '__main__.Animal'>, <class 'object'>]
```

---

## 2. Why does it exist?

Looking at the actual MRO is the fastest way to debug "why did *that* method run?" in a class tree. This note is the practical toolbox; the previous note explains the C3 theory.

---

## 3. When should I use it?

Print the MRO when a method behaves unexpectedly, when you add a mixin, or when `super()` seems to call the wrong class.

---

## 4. How does it work?

### Three ways to read it

```python
import inspect
print(Dog.__mro__ == tuple(Dog.mro()) == inspect.getmro(Dog))
```

```text
True
```

### Readable form

```python
def show(cls):
    return " -> ".join(c.__name__ for c in cls.__mro__)

print(show(Dog))
print(show(bool))
```

```text
Dog -> Animal -> object
bool -> int -> object
```

### Finding where a name comes from

```python
def where(cls, name):
    for c in cls.__mro__:
        if name in vars(c):
            return c.__name__

class Base:
    def run(self): pass
class Mixin:
    def stop(self): pass
class App(Mixin, Base): pass

print(where(App, "run"), where(App, "stop"), where(App, "__repr__"))
```

```text
Base Mixin object
```

### On instances

`obj.__mro__` does not work on instances; use `type(obj).__mro__`.

---

## 5. Syntax and rules

```python
Cls.__mro__             # tuple
Cls.mro()               # list
type(obj).__mro__       # from an instance
inspect.getmro(Cls)
```

---

## 6. Parameters and return values

- `Cls.mro()` takes no arguments and returns a new list.
- `Cls.__mro__` is a read-only tuple stored on the class.

---

## 7. My practical examples

### Example 1: Show a hybrid class

```python
class A: pass
class B(A): pass
class C(A): pass
class D(B, C): pass
print(show(D))
```

```text
D -> B -> C -> A -> object
```

### Example 2: Instance vs class

```python
d = D()
print(type(d).__mro__[0].__name__, hasattr(d, "__mro__"))
```

```text
D False
```

### Example 3: Built-in types have MROs

```python
print(show(int), "|", show(dict))
```

```text
int -> object | dict -> object
```

### Example 4: Practice

Add a `LoggingMixin` to a class and print the MRO before and after to see where it was inserted.

---

## 8. Common mistakes

### Mistake 1: Calling `obj.mro()` on an instance.

`mro` is defined on `type`, so instances do not have it. Use `type(obj).mro()`.

### Mistake 2: Trying to assign to `__mro__`.

It is read-only. To change the order, change the base classes (or a metaclass's `mro()`).

### Mistake 3: Forgetting `object` at the end.

Every MRO ends with `object`. If you count entries by hand, include it.

### Mistake 4: Reading only `__bases__`.

`__bases__` shows direct parents only. The full search order is in `__mro__`.

---

## 9. Edge cases

### 1. The MRO is computed once.

Python calculates it at class creation. Changing `__bases__` later recomputes it, but this is rare.

### 2. `mro()` can be overridden in a metaclass.

That is how some frameworks customise lookup, but it is advanced.

### 3. Interfaces in `typing`.

Protocols and generic aliases appear in `__mro__` only when subclassed explicitly.

### 4. `__mro_entries__`.

Objects that are not classes can customise what bases they stand for through `__mro_entries__` (used by `typing.Generic[T]`).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Method Resolution Order | The theory |
| __mro__ | The attribute |
| super() | Follows it |
| Multiple Inheritance | Where it matters |
| inspect | `getmro` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can print and read the MRO of any class.
- [ ] I can find which class provides a method.
