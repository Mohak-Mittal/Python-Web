---
title: "Dynamic Methods"
type: python-concept
level: 5
topic: 22
tags: [dynamic-methods]
---

## 1. What is it?

**Dynamic methods are methods added to a class or an object at runtime, instead of being written in the class body.**

```python
class Dog:
    def __init__(self, name): self.name = name

def bark(self):
    return f"{self.name} says Woof"

Dog.bark = bark                  # add to the class
print(Dog("Rex").bark())
```

```text
Rex says Woof
```

---

## 2. Why does it exist?

It enables plug-ins, mixing in behaviour at runtime, patching during tests (monkey patching) and generating methods in loops.

---

## 3. When should I use it?

Use it for testing (replace a function temporarily), for plug-in systems, and when many similar methods can be generated from data. Be careful in application code: it makes behaviour harder to find.

---

## 4. How does it work?

### On the class: becomes a normal method

Assigning a **function** to a class attribute makes it a method for every object, old and new.

```python
d = Dog("Old")
Dog.shout = lambda self: self.name.upper()
print(d.shout())
```

```text
OLD
```

### On one object: does NOT get `self`

```python
rex = Dog("Rex")
rex.sit = lambda: "sitting"
print(rex.sit())
```

```text
sitting
```

To bind an instance method manually use `types.MethodType`:

```python
import types
def jump(self): return f"{self.name} jumps"
rex.jump = types.MethodType(jump, rex)
print(rex.jump())
```

```text
Rex jumps
```

### Generating methods in a loop

```python
class Colors: pass

def make(color):
    def method(self):
        return f"I am {color}"
    return method

for c in ("red", "blue"):
    setattr(Colors, f"is_{c}", make(c))

print(Colors().is_red(), Colors().is_blue())
```

```text
I am red I am blue
```

Using a factory function (`make`) avoids the late-binding closure trap.

---

## 5. Syntax and rules

```python
Class.name = function                         # all objects
obj.name = types.MethodType(function, obj)    # one object, bound
setattr(Class, "name", function)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Monkey patching in a test

```python
class Clock:
    def now(self): return "real time"

orig = Clock.now
Clock.now = lambda self: "12:00 (fake)"
print(Clock().now())
Clock.now = orig
print(Clock().now())
```

```text
12:00 (fake)
real time
```

### Example 2: Late-binding trap

```python
class Bad: pass
for c in ("red", "blue"):
    setattr(Bad, f"is_{c}", lambda self: c)
print(Bad().is_red(), Bad().is_blue())
```

```text
blue blue
```

### Example 3: Method from a string name

```python
class Calc:
    def add(self, a, b): return a + b
op = "add"
print(getattr(Calc(), op)(2, 3))
```

```text
5
```

### Example 4: Practice

Add `get_x`, `get_y`, `get_z` methods to a `Point` class in a loop using a factory function.

---

## 8. Common mistakes

### Mistake 1: Assigning a lambda to an object and expecting `self`.

A function stored on an instance is not bound, so `obj.f()` passes nothing. Use `types.MethodType` or assign to the class.

### Mistake 2: Late-binding closures in loops.

All lambdas created in a loop see the **last** value of the loop variable. Create each one in a factory function or use a default argument (`c=c`).

### Mistake 3: Patching and forgetting to restore.

A monkey patch stays for the whole program. Restore it (or use `unittest.mock.patch`) to avoid breaking other tests.

### Mistake 4: Making behaviour impossible to find.

Methods added at runtime do not appear in the source. Document them, or use a clear registration system.

---

## 9. Edge cases

### 1. Changes affect existing objects.

Adding a method to the class makes it available to objects created earlier.

### 2. Built-in types are protected.

`int.double = ...` raises `TypeError: cannot set 'double' attribute of immutable type 'int'`.

### 3. Special methods must be on the class.

`obj.__len__ = ...` on an instance does nothing for `len(obj)`; set it on the class.

### 4. Bound methods hold a reference.

A `MethodType` keeps the object alive, so a stored bound method can create a reference cycle.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dynamic Attributes | Runtime data |
| setattr() | Add by name |
| Methods | Binding rules |
| Decorators | Wrap methods |
| Metaprogramming | Generating classes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can add methods at runtime in the correct way.
- [ ] I can avoid the late-binding trap.
