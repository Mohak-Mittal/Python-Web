---
title: "super()"
type: python-function
level: 5
topic: 21
tags: [super]
---

## 1. What is it?

**`super()` returns a proxy that lets you call a method from the *next* class in the method resolution order, usually the parent.**

```python
class Animal:
    def __init__(self, name):
        self.name = name
    def describe(self):
        return f"Animal {self.name}"

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed
    def describe(self):
        return super().describe() + f" ({self.breed})"

print(Dog("Rex", "Lab").describe())
```

```text
Animal Rex (Lab)
```

---

## 2. Why does it exist?

It lets a child reuse the parent's work instead of copying it, and it keeps working correctly when classes are rearranged or combined with multiple inheritance.

---

## 3. When should I use it?

Use `super().__init__(...)` in every subclass `__init__`, and use `super().method()` when extending (not replacing) an inherited method.

---

## 4. How does it work?

### Zero-argument form

In Python 3, `super()` inside a method figures out the class and `self` by itself. It is the same as `super(CurrentClass, self)`.

```python
class A:
    def hi(self): return "A"
class B(A):
    def hi(self): return "B>" + super(B, self).hi()
class C(A):
    def hi(self): return "C>" + super().hi()

print(B().hi(), C().hi())
```

```text
B>A C>A
```

### Next in the MRO, not "the parent"

```python
class Base:
    def f(self): return "Base"
class Left(Base):
    def f(self): return "Left>" + super().f()
class Right(Base):
    def f(self): return "Right>" + super().f()
class Both(Left, Right):
    def f(self): return "Both>" + super().f()

print(Both().f())
```

```text
Both>Left>Right>Base
```

`Left` calls `super().f()` and reaches **`Right`**, not `Base`.

### In class methods and static contexts

`super()` also works in class methods, using `cls`. It does not work in a static method (no class context), so use `super(Cls, Cls)` style there.

---

## 5. Syntax and rules

```python
super().method(args)              # most common
super().__init__(args)
super(Cls, obj).method(args)      # explicit form
super(Cls, Cls).class_method()    # for class-level calls
```

---

## 6. Parameters and return values

- No arguments: uses the enclosing class and the first parameter of the method.
- `super(type, obj_or_type)`: explicit form.
- Returns: a proxy object, not the parent itself.

---

## 7. My practical examples

### Example 1: Extending __init__

```python
class Account:
    def __init__(self, owner, balance=0):
        self.owner, self.balance = owner, balance

class Savings(Account):
    def __init__(self, owner, balance=0, rate=0.04):
        super().__init__(owner, balance)
        self.rate = rate

print(vars(Savings("Asha", 100)))
```

```text
{'owner': 'Asha', 'balance': 100, 'rate': 0.04}
```

### Example 2: Extending a class method

```python
class Config:
    @classmethod
    def defaults(cls):
        return {"debug": False}

class DevConfig(Config):
    @classmethod
    def defaults(cls):
        d = super().defaults()
        d["debug"] = True
        return d

print(DevConfig.defaults())
```

```text
{'debug': True}
```

### Example 3: Cooperative keyword arguments

```python
class Base:
    def __init__(self, **kw):
        assert not kw, f"unexpected: {kw}"
class Named(Base):
    def __init__(self, name, **kw):
        super().__init__(**kw)
        self.name = name
class Aged(Base):
    def __init__(self, age, **kw):
        super().__init__(**kw)
        self.age = age
class Person(Named, Aged): pass

print(vars(Person(name="Asha", age=30)))
```

```text
{'age': 30, 'name': 'Asha'}
```

### Example 4: Practice

Create `Shape -> Rect -> Square` where `Square.__init__(side)` calls `super().__init__(side, side)`.

---

## 8. Common mistakes

### Mistake 1: Forgetting to call `super().__init__()`.

The parent's attributes are not created, so later code raises `AttributeError`.

### Mistake 2: Passing the wrong arguments to the parent.

In multiple inheritance the next class may not be the one you expect. Use `**kwargs` and let each class take what it needs.

### Mistake 3: Mixing `super()` with explicit parent calls.

`Parent.__init__(self)` in one class and `super()` in another can cause some `__init__` methods to run twice or not at all.

### Mistake 4: Using `super()` outside a method.

Zero-argument `super()` only works inside a function defined in a class. At module level you get `RuntimeError: super(): no arguments`.

---

## 9. Edge cases

### 1. `super()` needs `__class__`.

The zero-argument form relies on a hidden `__class__` cell created by the compiler for functions defined inside a class body.

### 2. `super()` inside `@dataclass(slots=True)`.

Slots dataclasses build a **new** class, so the hidden `__class__` cell still points at the old one. In Python 3.12, zero-argument `super()` inside such a method can fail with `TypeError`; if you meet this, use the explicit form `super(ClassName, self)` or avoid `slots=True` for that class.

### 3. `super()` can reach sibling classes.

In a diamond, the next class in the MRO is a sibling, so parents must be written cooperatively.

### 4. Attribute lookup through `super()`.

`super().x` looks up `x` starting after the current class, so it does not see instance attributes shadowing it.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Inheritance | Where super is used |
| Method Resolution Order | Defines what is next |
| __init__() | Most common use |
| Method Overriding | Extending |
| Multiple Inheritance | Cooperative design |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can extend `__init__` and normal methods with `super()`.
- [ ] I can explain `super()` in a diamond.
