---
title: "__init__()"
type: python-method
level: 5
topic: 23
tags: [init]
---

## 1. What is it?

**`__init__(self, ...)` initialises a newly created object. In the data model it is the method Python calls right after `__new__` returns an instance.**

```python
class Point:
    def __init__(self, x=0, y=0):
        self.x = x
        self.y = y

print(vars(Point(3)))
```

```text
{'x': 3, 'y': 0}
```

(The basic idea is covered in OOP Fundamentals; this note focuses on its role in the data model.)

---

## 2. Why does it exist?

It is the standard hook for setting up state, so every instance starts consistent.

---

## 3. When should I use it?

Define it whenever objects need data. Leave it out only for stateless classes.

---

## 4. How does it work?

### Data-model facts

- Called by `type.__call__` after `__new__`.
- Must return `None`.
- Receives the same arguments as `__new__`.
- Is inherited; a subclass that defines its own replaces it.

### Checking the call

```python
class T:
    def __init__(self):
        print("init called")
        return None

T()
```

```text
init called
```

### Returning a value is an error

```python
class Bad:
    def __init__(self):
        return 5
Bad()
```

```text
TypeError: __init__() should return None, not 'int'
```

### `__init_subclass__` and `__post_init__`

Related hooks: `__init_subclass__` runs when a **class** is subclassed; dataclasses call `__post_init__` after the generated `__init__`.

---

## 5. Syntax and rules

```python
def __init__(self, *args, **kwargs) -> None:
    ...
```

---

## 6. Parameters and return values

- `self`: the new object.
- Everything else comes from the class call.
- Return: must be `None`.

---

## 7. My practical examples

### Example 1: Keyword-only options

```python
class Client:
    def __init__(self, host, *, timeout=5, retries=3):
        self.host, self.timeout, self.retries = host, timeout, retries
print(vars(Client("x.com", retries=1)))
```

```text
{'host': 'x.com', 'timeout': 5, 'retries': 1}
```

### Example 2: Skipped when __new__ returns another type

```python
class Skip:
    def __new__(cls): return 1
    def __init__(self): print("not printed")
print(Skip())
```

```text
1
```

### Example 3: Running init again

```python
p = Point(1, 2)
p.__init__(9, 9)
print(p.x, p.y)
```

```text
9 9
```

### Example 4: Practice

Create a class whose `__init__` accepts `*args` and stores them as a tuple attribute.

---

## 8. Common mistakes

### Mistake 1: Returning from `__init__`.

`return value` raises `TypeError: __init__() should return None`.

### Mistake 2: Not calling `super().__init__()` with cooperative parents.

The next class in the MRO never initialises.

### Mistake 3: Heavy side effects.

Network or file work in `__init__` makes objects hard to create and test.

### Mistake 4: Mutable default argument.

`def __init__(self, data=[])` shares one list across objects.

---

## 9. Edge cases

### 1. `object.__init__` rejects extra arguments.

If neither `__new__` nor `__init__` is customised, `Cls(1)` raises `TypeError`.

### 2. Exceptions discard the object.

A failing `__init__` means the caller never receives the instance.

### 3. Dataclasses generate it.

`@dataclass` writes `__init__` from field annotations.

### 4. `__init__` and `__slots__`.

Assigning an attribute not in `__slots__` raises `AttributeError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __init__() | OOP Fundamentals note |
| __new__() | Creation |
| Constructors | Overview |
| super() | Chaining |
| Dataclasses | Generated init |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain `__init__` in the creation sequence.
- [ ] I can use keyword-only parameters in it.
