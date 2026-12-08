---
title: "typing.TypedDict"
type: python-concept
level: 5
topic: 24
tags: [typing-typeddict]
---

## 1. What is it?

**`typing.TypedDict` describes the **shape of a dictionary** (which keys exist and their value types) for type checkers. At runtime it is just a normal `dict`.**

```python
from typing import TypedDict

class Movie(TypedDict):
    title: str
    year: int

m: Movie = {"title": "Dune", "year": 2021}
print(m, type(m).__name__)
```

```text
{'title': 'Dune', 'year': 2021} dict
```

---

## 2. Why does it exist?

JSON-like data is usually dictionaries. `TypedDict` lets tools such as mypy and your editor check key names and value types without converting to classes.

---

## 3. When should I use it?

Use it for data that must remain a plain dictionary (JSON from APIs, config files, kwargs). Use dataclasses when you want real objects with behaviour.

---

## 4. How does it work?

### Runtime behaviour

Nothing is checked at runtime:

```python
bad: Movie = {"title": 123, "extra": True}
print(bad)
```

```text
{'title': 123, 'extra': True}
```

Type checkers would flag this line, Python itself does not.

### Optional keys

```python
class Options(TypedDict, total=False):
    verbose: bool
    retries: int

print(Options(verbose=True))
```

```text
{'verbose': True}
```

### Required and NotRequired (3.11+)

```python
from typing import NotRequired

class User(TypedDict):
    name: str
    nickname: NotRequired[str]

print(User(name="Asha"))
```

```text
{'name': 'Asha'}
```

### Inheritance

```python
class Film(Movie):
    director: str
print(Film.__required_keys__ == frozenset({"title", "year", "director"}))
```

```text
True
```

### No isinstance

```python
isinstance(m, Movie)
```

```text
TypeError: TypedDict does not support instance and class checks
```

---

## 5. Syntax and rules

```python
class Name(TypedDict):
    key: type
class Name2(TypedDict, total=False):
    key: type
Name3 = TypedDict("Name3", {"key": int})     # functional form
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Calling it builds a dict

```python
print(Movie(title="Alien", year=1979))
```

```text
{'title': 'Alien', 'year': 1979}
```

### Example 2: Annotations available

```python
print(Movie.__annotations__)
```

```text
{'title': <class 'str'>, 'year': <class 'int'>}
```

### Example 3: Keys are checked only by tools

```python
m2: Movie = {}
print(m2)
```

```text
{}
```

### Example 4: Practice

Define a `Config` TypedDict for a JSON settings file and write a function typed to accept it.

---

## 8. Common mistakes

### Mistake 1: Expecting runtime validation.

No error appears for wrong keys or types. Use `pydantic` or manual checks when you need enforcement.

### Mistake 2: Using `isinstance(x, MyTypedDict)`.

It raises `TypeError: TypedDict does not support instance and class checks`.

### Mistake 3: Adding methods.

A `TypedDict` class body only holds annotations.

### Mistake 4: Mixing `total=False` with required keys.

Use `Required[...]` (3.11+) or two classes for a mix.

---

## 9. Edge cases

### 1. Instances are plain dicts.

`type(m)` is `dict`; `m.keys()` and `json.dumps(m)` work normally.

### 2. Class syntax needs identifiers.

For keys like `"first-name"` use the functional form.

### 3. Extra keys are an error for checkers.

Typed dicts are closed by default in the checker's view.

### 4. `ReadOnly` (3.13).

Marks keys immutable for type checkers; not in 3.12.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| @dataclass | Real objects |
| typing.NamedTuple | Immutable records |
| Type Hinting | Static typing |
| json module | Typical data |
| Dictionaries | Runtime type |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can describe a dictionary shape with `TypedDict`.
- [ ] I can explain that nothing is checked at runtime.
