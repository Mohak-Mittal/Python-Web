---
title: "make_dataclass()"
type: python-function
level: 5
topic: 24
tags: [make-dataclass]
---

## 1. What is it?

**`dataclasses.make_dataclass()` builds a dataclass **at runtime** from a list of field descriptions, without writing a `class` statement.**

```python
from dataclasses import make_dataclass, field

Point = make_dataclass(
    "Point",
    [("x", int), ("y", int, field(default=0))],
)
print(Point(3), Point.__name__)
```

```text
Point(x=3, y=0) Point
```

---

## 2. Why does it exist?

Sometimes the fields are not known until the program runs (columns of a CSV file, a configuration schema). `make_dataclass` creates a proper class from such data.

---

## 3. When should I use it?

Use it for dynamic schemas, code generators, tests and tools. For normal code, the `@dataclass` statement is clearer.

---

## 4. How does it work?

### Field specs

Each item can be:

- `"name"` (type `Any`),
- `("name", type)`,
- `("name", type, field(...))`.

### Options

All `@dataclass` options plus `bases`, `namespace` (extra attributes and methods), and in Python 3.12 `module`.

```python
Product = make_dataclass(
    "Product",
    [("name", str), ("price", float)],
    frozen=True,
    namespace={"label": lambda self: f"{self.name}: {self.price}"},
)
p = Product("Pen", 2.5)
print(p.label(), p)
```

```text
Pen: 2.5 Product(name='Pen', price=2.5)
```

### From data

```python
columns = ["id", "title", "year"]
Row = make_dataclass("Row", columns)
print(Row(1, "Dune", 1965))
```

```text
Row(id=1, title='Dune', year=1965)
```

### With bases

```python
class Greeter:
    def greet(self): return f"Hi {self.name}"
Person = make_dataclass("Person", [("name", str)], bases=(Greeter,))
print(Person("Asha").greet())
```

```text
Hi Asha
```

---

## 5. Syntax and rules

```python
make_dataclass(cls_name, fields, *, bases=(), namespace=None,
               init=True, repr=True, eq=True, order=False,
               unsafe_hash=False, frozen=False, ...)
```

---

## 6. Parameters and return values

- `cls_name`: name of the new class.
- `fields`: iterable of names or `(name, type[, field])` tuples.
- Keyword options as for `@dataclass`; `bases` and `namespace` for extra structure.
- Returns the new class.

---

## 7. My practical examples

### Example 1: Defaults must come last

```python
make_dataclass("Bad", [("a", int, field(default=1)), ("b", int)])
```

```text
TypeError: non-default argument 'b' follows default argument
```

### Example 2: Invalid field name

```python
make_dataclass("Bad", ["class"])
```

```text
TypeError: Field names must not be keywords: 'class'
```

### Example 3: Check it is a normal dataclass

```python
from dataclasses import is_dataclass, fields
print(is_dataclass(Row), [f.name for f in fields(Row)])
```

```text
True ['id', 'title', 'year']
```

### Example 4: Practice

Read the header of a CSV text and create a dataclass with one field per column, then build objects from the rows.

---

## 8. Common mistakes

### Mistake 1: Using invalid or duplicate names.

Keywords like `class` and duplicates raise `TypeError`/`ValueError` when the class is built.

### Mistake 2: Defaults before required fields.

Same ordering rule as normal dataclasses.

### Mistake 3: Expecting type checking by type hints.

The types are just annotations.

### Mistake 4: Overusing it.

Static tools cannot see these classes, so editors give no autocompletion. Prefer normal classes when fields are fixed.

---

## 9. Edge cases

### 1. Module name.

The class gets `__module__` of the caller by default; Python 3.12 added a `module` argument.

### 2. Pickling.

Dynamic classes can only be pickled if they are importable by name; assign them to a module-level variable with the same name.

### 3. `namespace` can hold methods and class attributes.

Use it to add behaviour.

### 4. Under the hood.

It calls `type()` and then applies `dataclass()` to the result.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| @dataclass | Static version |
| Dataclass Fields | Field rules |
| field() | Per-field options |
| type() | Dynamic classes |
| Metaprogramming | Generating classes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create a dataclass dynamically from names.
- [ ] I can add bases and methods with it.
