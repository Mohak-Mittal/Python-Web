---
title: "Hybrid Inheritance"
type: python-concept
level: 5
topic: 21
tags: [hybrid-inheritance]
---

## 1. What is it?

**Hybrid inheritance combines more than one kind of inheritance (for example hierarchical plus multiple) in a single design. The classic example is the diamond.**

```python
class Person:
    def role(self): return "person"
class Teacher(Person):
    def role(self): return "teacher>" + super().role()
class Student(Person):
    def role(self): return "student>" + super().role()
class TeachingAssistant(Teacher, Student):
    def role(self): return "ta>" + super().role()

print(TeachingAssistant().role())
```

```text
ta>teacher>student>person
```

---

## 2. Why does it exist?

Real models rarely fit one tidy shape. A teaching assistant is both a teacher and a student. Hybrid inheritance lets a class combine abilities from several branches of a hierarchy.

---

## 3. When should I use it?

Use sparingly, mostly with cooperative mixins. If the result is hard to explain, switch to composition.

---

## 4. How does it work?

### The MRO makes it safe

```python
print([c.__name__ for c in TeachingAssistant.__mro__])
```

```text
['TeachingAssistant', 'Teacher', 'Student', 'Person', 'object']
```

`Person` appears **once**, after both `Teacher` and `Student`. Each `super()` call moves to the next class in this list.

### Cooperative `__init__`

```python
class Base:
    def __init__(self, **kw):
        print("Base", kw)
class Left(Base):
    def __init__(self, left=None, **kw):
        print("Left", left)
        super().__init__(**kw)
class Right(Base):
    def __init__(self, right=None, **kw):
        print("Right", right)
        super().__init__(**kw)
class Both(Left, Right):
    pass

Both(left=1, right=2)
```

```text
Left 1
Right 2
Base {}
```

Each class takes what it needs and passes the rest on.

---

## 5. Syntax and rules

```python
class Top: ...
class Left(Top): ...
class Right(Top): ...
class Bottom(Left, Right): ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Which method wins

```python
class A:
    def f(self): return "A"
class B(A): pass
class C(A):
    def f(self): return "C"
class D(B, C): pass
print(D().f())
```

```text
C
```

### Example 2: Check the order

```python
print([k.__name__ for k in D.__mro__])
```

```text
['D', 'B', 'C', 'A', 'object']
```

### Example 3: Fixing a conflict by order

```python
class E(C, B): pass
print(E().f(), [k.__name__ for k in E.__mro__])
```

```text
C ['E', 'C', 'B', 'A', 'object']
```

### Example 4: Practice

Build `Employee`, `Manager(Employee)`, `Developer(Employee)` and `TechLead(Manager, Developer)`; print the MRO and test `super()` chains.

---

## 8. Common mistakes

### Mistake 1: Using explicit parent names in a diamond.

`Teacher.role(self)` inside `Bottom` can run `Person.role` twice. `super()` runs each class once.

### Mistake 2: Not forwarding `**kwargs`.

If `Left.__init__` swallows unknown keywords, `Right` never receives its arguments.

### Mistake 3: Assuming left-to-right depth first.

Python's order is C3, not simple depth-first. `Person` comes **after** both children even though it is listed deeper.

### Mistake 4: Making hybrids for convenience.

If you must draw a diagram to explain the class, simplify it.

---

## 9. Edge cases

### 1. `D().f()` returns "C" above.

Because `B` does not define `f`, and `C` appears before `A` in the MRO, `C.f` wins over `A.f`.

### 2. Inconsistent hierarchies fail.

Python raises `TypeError` rather than guessing.

### 3. `super()` in one branch affects the others.

A class that stops calling `super()` blocks the rest of the chain, including siblings.

### 4. Mixins shine here.

Small cooperative mixins with `super()` are the safest hybrid style.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Multiple Inheritance | Several parents |
| Hierarchical Inheritance | Many children |
| Method Resolution Order | C3 rules |
| super() | Cooperative calls |
| Composition over Inheritance | Simpler alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can trace a diamond with `super()`.
- [ ] I can print and explain an MRO.
