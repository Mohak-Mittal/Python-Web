---
title: "Name Mangling"
type: python-concept
level: 5
topic: 22
tags: [name-mangling]
---

## 1. What is it?

**Name mangling is Python's automatic renaming of attributes that start with two underscores (and do not end with two) inside a class body: `__x` becomes `_ClassName__x`.**

```python
class Vault:
    def __init__(self):
        self.__key = "abc"

v = Vault()
print(vars(v))
print(v._Vault__key)
```

```text
{'_Vault__key': 'abc'}
abc
```

---

## 2. Why does it exist?

It stops a subclass from accidentally overwriting a base-class attribute that happens to have the same name.

---

## 3. When should I use it?

Use it only for attributes that must stay separate between a class and its subclasses (library base classes). Do not use it as a security feature.

---

## 4. How does it work?

### The rule

Inside `class Name`, any identifier of the form `__word` (no trailing double underscore) becomes `_Name__word`. This works for attributes, methods and even local names inside the class body.

```python
class A:
    __count = 0
    def __secret(self): return "A secret"
    def reveal(self): return self.__secret()

print(sorted(n for n in vars(A) if "A_" in n or "A__" in n))
print(A().reveal())
```

```text
['_A__count', '_A__secret']
A secret
```

### Why subclasses don't clash

```python
class Base:
    def __init__(self): self.__id = "base"
    def base_id(self): return self.__id
class Child(Base):
    def __init__(self):
        super().__init__()
        self.__id = "child"
    def child_id(self): return self.__id

c = Child()
print(c.base_id(), c.child_id())
print(sorted(vars(c)))
```

```text
base child
['_Base__id', '_Child__id']
```

### Inspecting

`dir(obj)` shows the mangled names, so you can find them.

---

## 5. Syntax and rules

```python
class Name:
    __x = 1               # _Name__x
    def __m(self): ...    # _Name__m
    __dunder__ = 2        # NOT mangled
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Mangled name in dir()

```python
class P:
    def __init__(self): self.__v = 1
print([n for n in dir(P()) if "v" in n and n.startswith("_P")])
```

```text
['_P__v']
```

### Example 2: Setting from outside is a different attribute

```python
p = P()
p.__v = 99
print(vars(p))
```

```text
{'_P__v': 1, '__v': 99}
```

### Example 3: Leading underscores in class name

```python
class _Hidden:
    def __init__(self): self.__z = 1
print(list(vars(_Hidden())))
```

```text
['_Hidden__z']
```

### Example 4: Practice

Create a parent and child that both use `__data` and list `vars(child)` to see two separate names.

---

## 8. Common mistakes

### Mistake 1: Reading `obj.__x` from outside the class.

Outside code is not mangled, so `obj.__x` looks for a plain `__x` that does not exist. You get `AttributeError`.

### Mistake 2: Assuming it is encryption.

It is a simple rename. Anyone can use `_Class__x`.

### Mistake 3: Mangling inside nested classes.

The class name used is the **innermost** enclosing class, which can confuse access from outer classes.

### Mistake 4: Writing `__x__` for private use.

Names with trailing double underscores are reserved for Python and are not mangled.

---

## 9. Edge cases

### 1. Class name underscores are stripped.

Class `__Hidden` mangles to `_Hidden__x` (leading underscores removed; a name that is only underscores is not mangled).

### 2. Works on methods and class attributes.

`__method` is stored under `_Class__method`, which can be overridden by that exact name only.

### 3. `getattr` needs the full name.

Strings are never mangled.

### 4. Pickle and copy are fine.

They store the mangled name as an ordinary key.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Private Naming | Usage |
| Protected Naming | Convention |
| __dict__ | Where it shows |
| Encapsulation | Purpose |
| Inheritance | Why it exists |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can predict mangled names for attributes and methods.
- [ ] I can explain why mangling is not security.
