---
title: "__init__()"
type: python-method
level: 5
topic: 21
tags: [init]
---

## 1. What is it?

**`__init__` is the special method Python calls automatically right after a new object is created, to set its starting state.**

```python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age

d = Dog("Rex", 3)
print(d.name, d.age)
```

```text
Rex 3
```

You never call it by name in normal code; writing `Dog("Rex", 3)` is enough.

---

## 2. Why does it exist?

Without it you would create an empty object and then fill in attributes one by one, which is easy to forget. `__init__` guarantees that every object starts with the attributes the class needs.

---

## 3. When should I use it?

Define `__init__` whenever your objects need data to exist or need setup (validation, creating internal lists). Skip it for classes that need no state.

---

## 4. How does it work?

### Order of events

```python
class Demo:
    def __init__(self, x):
        print("init runs with", x)
        self.x = x

obj = Demo(7)
print(obj.x)
```

```text
init runs with 7
7
```

### Defaults and keyword arguments

```python
class Server:
    def __init__(self, host="localhost", port=8000, *, debug=False):
        self.host, self.port, self.debug = host, port, debug

s = Server(port=9000, debug=True)
print(vars(s))
```

```text
{'host': 'localhost', 'port': 9000, 'debug': True}
```

### Calling the parent

```python
class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name, tricks):
        super().__init__(name)
        self.tricks = tricks

print(vars(Dog("Rex", ["sit"])))
```

```text
{'name': 'Rex', 'tricks': ['sit']}
```

---

## 5. Syntax and rules

```python
def __init__(self, param1, param2=default, *args, **kwargs):
    self.attr = param1
```

- Must accept `self` first.
- Must return `None`.
- Is inherited; a subclass `__init__` replaces it entirely unless it calls `super().__init__()`.

---

## 6. Parameters and return values

- `self`: the new object (already created by `__new__`).
- Any other parameters: whatever the caller passes to the class.
- Returns: `None` only.

---

## 7. My practical examples

### Example 1: Validate then store

```python
class Product:
    def __init__(self, name, price):
        if price < 0:
            raise ValueError("price must be >= 0")
        self.name = name
        self.price = price

p = Product("Pen", 10)
print(p.name, p.price)
```

```text
Pen 10
```

### Example 2: Fresh list per object

```python
class Basket:
    def __init__(self, items=None):
        self.items = list(items) if items else []

a, b = Basket(), Basket(["x"])
a.items.append("y")
print(a.items, b.items)
```

```text
['y'] ['x']
```

### Example 3: Missing argument

```python
Product("Pen")
```

```text
TypeError: Product.__init__() missing 1 required positional argument: 'price'
```

### Example 4: Practice

Write a `Rectangle(w, h)` that rejects non-positive sizes and stores `area` as a method, not an attribute.

---

## 8. Common mistakes

### Mistake 1: Misspelling the name.

`__int__` or `__innit__` is just another method, so no initialisation happens and you get "takes no arguments" errors. Python only calls exactly `__init__` (two underscores each side).

### Mistake 2: Forgetting `super().__init__()` in a subclass.

The parent's attributes are never created. Later code that uses `self.name` raises `AttributeError`.

### Mistake 3: Using a mutable default argument.

`def __init__(self, items=[])` shares one list between all objects. Use `None` and create the list inside.

### Mistake 4: Returning something.

`return x` in `__init__` raises `TypeError`. Use class methods if you need to return something different.

---

## 9. Edge cases

### 1. `__init__` is optional.

Objects of classes without it start with no attributes and accept no arguments.

### 2. `__init__` runs again if you call the class again.

Each `Dog(...)` call creates a **new** object and initialises it; it never reuses an old one.

### 3. Positional-only and keyword-only parameters are allowed.

`def __init__(self, a, /, b, *, c)` works exactly like any function, and you can use this to design strict APIs.

### 4. Exceptions in `__init__` propagate to the caller.

The partially built object is thrown away. Use `try/except` around the class call, not inside `__init__`, to handle bad input.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Constructors | The wider idea |
| __new__() | Runs before `__init__` |
| super() | Calling the parent initializer |
| self | The new object |
| Dataclasses | Generate `__init__` for you |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write `__init__` with defaults and validation.
- [ ] I can call a parent initializer with `super()`.
