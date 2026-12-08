---
title: "NotImplementedError"
type: python-concept
level: 4
topic: 18
tags: [notimplementederror]
---

## 1. What is it?

**`NotImplementedError` is raised when a method that must be defined in a subclass has not been implemented. It is a placeholder for abstract behaviour.**

```python
class Shape:
    def area(self):
        raise NotImplementedError('subclass must implement area')
try:
    Shape().area()
except NotImplementedError as e:
    print(e)
```

Output:

```text
subclass must implement area
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `NotImplementedError` covers this case.

---

## 3. When should I use it?

You will meet it when calling an abstract method on the base class.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`NotImplementedError` inherits from `RuntimeError`.

```python
print(NotImplementedError.__mro__)
```

### Common causes

- Calling an abstract method on the base class.
- Unfinished code marked with a `raise NotImplementedError`.

### How to handle it

Implement the method in the subclass. For real abstract classes use `abc.ABC` and `@abstractmethod`, which errors at instantiation.

```python
from abc import ABC, abstractmethod
class Shape(ABC):
    @abstractmethod
    def area(self): ...
```

---

## 5. Syntax and rules

```text
class NotImplementedError(RuntimeError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
class Shape:
    def area(self):
        raise NotImplementedError('subclass must implement area')
try:
    Shape().area()
except NotImplementedError as e:
    print(e)
```

### Example 2: Catch it

```python
try:
    class Shape:
        def area(self):
            raise NotImplementedError('subclass must implement area')
    try:
        Shape().area()
    except NotImplementedError as e:
        print(e)
except NotImplementedError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(NotImplementedError, RuntimeError))
```

### Example 4: Practice

Write a function that raises `NotImplementedError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Confusing with the constant `NotImplemented` (used by operators).

### Mistake 2: Raising `NotImplemented` instead of `NotImplementedError`.

### Mistake 3: Forgetting to document which methods to override.

---

## 9. Edge cases

### 1. `NotImplemented` (the value) is returned from `__eq__`, `__add__` etc. to say 'try the other side'.

### 2. `abc` raises `TypeError` at instantiation.

### 3. Often used in tutorials as a to-do marker.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| RuntimeError | Parent |
| abc module (Level 05) | Abstract classes |
| Operator Overloading (Level 01) | `NotImplemented` |
| Inheritance (Level 05) | Overriding |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `NotImplementedError`.
- [ ] I know what usually causes it.
