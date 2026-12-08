---
title: "Multilevel Inheritance"
type: python-concept
level: 5
topic: 21
tags: [multilevel-inheritance]
---

## 1. What is it?

**Multilevel inheritance is a chain: a child class inherits from a parent, which itself inherits from a grandparent.**

```python
class Animal:
    def eat(self): return "eating"
class Mammal(Animal):
    def feed_milk(self): return "feeding milk"
class Dog(Mammal):
    def bark(self): return "woof"

d = Dog()
print(d.eat(), d.feed_milk(), d.bark())
```

```text
eating feeding milk woof
```

---

## 2. Why does it exist?

It models gradual specialisation (living thing -> animal -> mammal -> dog) so each level adds a bit more.

---

## 3. When should I use it?

Use it when each level is a real, more specific kind of the previous one. Keep chains short: two or three levels are plenty.

---

## 4. How does it work?

### The chain

`Dog -> Mammal -> Animal -> object`

```python
print([c.__name__ for c in Dog.__mro__])
```

```text
['Dog', 'Mammal', 'Animal', 'object']
```

### `super()` links the levels

```python
class A:
    def __init__(self): print("A init"); self.a = 1
class B(A):
    def __init__(self): super().__init__(); print("B init"); self.b = 2
class C(B):
    def __init__(self): super().__init__(); print("C init"); self.c = 3

print(vars(C()))
```

```text
A init
B init
C init
{'a': 1, 'b': 2, 'c': 3}
```

Every level must call `super().__init__()` for the whole chain to run.

---

## 5. Syntax and rules

```python
class Grand: ...
class Parent(Grand): ...
class Child(Parent): ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Methods from all levels

```python
print(hasattr(d, "eat"), hasattr(d, "feed_milk"), hasattr(d, "bark"))
```

```text
True True True
```

### Example 2: Override in the middle

```python
class Base:
    def name(self): return "base"
class Mid(Base):
    def name(self): return "mid"
class Leaf(Mid): pass
print(Leaf().name())
```

```text
mid
```

### Example 3: issubclass up the chain

```python
print(issubclass(Dog, Animal), issubclass(Animal, Dog))
```

```text
True False
```

### Example 4: Practice

Create `Person -> Employee -> Manager`, each adding one attribute, and print all attributes of a manager.

---

## 8. Common mistakes

### Mistake 1: Skipping `super().__init__()` in the middle.

If `Mid.__init__` does not call `super()`, the grandparent's setup never runs, even if `Leaf` calls `Mid`.

### Mistake 2: Making the chain too deep.

Each extra level is another place a method might be overridden. Beyond three levels, prefer composition.

### Mistake 3: Changing the meaning of a method at each level.

If `name()` returns a label in one class and an id in the next, callers get confused. Keep the contract stable.

### Mistake 4: Forgetting that grandchildren see every change.

Editing `Animal` can break `Dog`. Test the whole chain after changing a base.

---

## 9. Edge cases

### 1. Class attributes are found by walking up.

`Dog.legs` may come from `Animal` three levels up unless overridden.

### 2. `__init__` arguments must pass through.

Each level must accept and forward the arguments the parents need (often with `*args, **kwargs`).

### 3. Private names are mangled per class.

`__x` in `Animal` becomes `_Animal__x`, so a method in `Dog` cannot use `__x` to reach it by that name.

### 4. Overriding twice.

If both `Mid` and `Leaf` override a method, only the most specific one runs unless it calls `super()`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Inheritance | General idea |
| Single Inheritance | One parent |
| Hierarchical Inheritance | Many children |
| super() | Chains calls |
| Method Resolution Order | Lookup path |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build a three-level chain and trace `__init__` calls.
- [ ] I can explain why deep chains are risky.
