---
title: "Private Naming"
type: python-concept
level: 5
topic: 22
tags: [private-naming]
---

## 1. What is it?

**Private naming means starting an attribute name with two underscores (`__name`). Python rewrites it to `_ClassName__name` so subclasses and outside code do not clash with it by accident.**

```python
class Safe:
    def __init__(self):
        self.__code = 1234         # stored as _Safe__code
    def check(self, guess):
        return guess == self.__code

s = Safe()
print(s.check(1234))
print(vars(s))
```

```text
True
{'_Safe__code': 1234}
```

---

## 2. Why does it exist?

Python has no real private keyword. Double underscores give a way to **avoid accidental name clashes** in inheritance and to signal "this is strictly internal".

---

## 3. When should I use it?

Use it sparingly: when a base class must keep an attribute that a subclass could accidentally reuse. For most internal data, a single underscore is enough.

---

## 4. How does it work?

### The rewrite

Inside a class body, `__x` becomes `_ClassName__x` at compile time.

```python
class A:
    def __init__(self): self.__x = 1
    def get(self): return self.__x
a = A()
print(a.get())
print(a._A__x)
```

```text
1
1
```

### Not secret

Anyone can read `a._A__x`. It is a safety rail, not a lock.

### Direct access fails

```python
a.__x
```

```text
AttributeError: 'A' object has no attribute '__x'
```

### Why subclasses are safe

```python
class B(A):
    def __init__(self):
        super().__init__()
        self.__x = 2         # becomes _B__x, no clash
    def get_b(self): return self.__x

b = B()
print(b.get(), b.get_b())
```

```text
1 2
```

---

## 5. Syntax and rules

```python
class C:
    def __init__(self):
        self.__hidden = 1          # _C__hidden
    def __helper(self): ...        # _C__helper
```

Names with **two leading and two trailing** underscores (`__init__`) are special methods and are **not** mangled.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Private method

```python
class Report:
    def __format(self, x): return f"[{x}]"
    def show(self, x): return self.__format(x)

print(Report().show("data"))
print([n for n in dir(Report) if "format" in n])
```

```text
[data]
['_Report__format', '__format__']
```

### Example 2: Outside access by mangled name

```python
r = Report()
print(r._Report__format("hack"))
```

```text
[hack]
```

### Example 3: Subclass cannot see it

```python
class Sub(Report):
    def try_it(self):
        return self.__format("x")
try:
    Sub().try_it()
except AttributeError as e:
    print(e)
```

```text
'Sub' object has no attribute '_Sub__format'
```

### Example 4: Practice

Create a base class and subclass that both use `__counter` and show that they keep separate values.

---

## 8. Common mistakes

### Mistake 1: Thinking it provides security.

The mangled name is easy to read. Use it for clash-avoidance, not for secrets.

### Mistake 2: Using it everywhere.

Heavy use makes testing and subclassing awkward. Prefer `_single` unless you need clash protection.

### Mistake 3: Accessing a private name from a subclass.

The subclass's `self.__x` is mangled to its **own** class name, so it fails to find the parent's attribute.

### Mistake 4: Using `getattr(obj, "__x")`.

String names are not mangled. You must spell `_Class__x` yourself.

---

## 9. Edge cases

### 1. Mangling happens at compile time.

Only code written inside the class body is changed; code outside is not.

### 2. Long class names.

Leading underscores of the class name are removed: class `_A` uses `_A__x`.

### 3. Names ending in two underscores are not mangled.

`__x__` stays as it is.

### 4. Module-level names are not mangled.

Only names inside class bodies are.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Name Mangling | The mechanism |
| Protected Naming | Single underscore |
| Encapsulation | Purpose |
| Inheritance | Where clashes appear |
| Properties | Controlled access |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain how `__x` becomes `_Class__x`.
- [ ] I can choose between `_x` and `__x`.
