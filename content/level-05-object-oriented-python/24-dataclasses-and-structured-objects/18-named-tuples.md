---
title: "Named Tuples"
type: python-concept
level: 5
topic: 24
tags: [named-tuples]
---

## 1. What is it?

**A named tuple (from `collections.namedtuple`) is a tuple subclass whose positions also have names, so you can write `p.x` instead of `p[0]`.**

```python
from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
print(p, p.x, p[1])
x, y = p
print(x + y)
```

```text
Point(x=3, y=4) 3 4
7
```

---

## 2. Why does it exist?

Plain tuples are compact but unreadable (`row[3]`). Named tuples give readable names while staying immutable, small and fast.

---

## 3. When should I use it?

Use them for simple immutable records, return values with several parts, and when you need tuple behaviour (unpacking, hashing, comparisons).

---

## 4. How does it work?

### Creating

```python
Student = namedtuple("Student", "name age grade", defaults=[10])
print(Student("Asha", 15))
```

```text
Student(name='Asha', age=15, grade=10)
```

`defaults` apply to the **rightmost** fields.

### Extra methods (all start with an underscore to avoid clashes)

| Name | Meaning |
|---|---|
| `_fields` | tuple of field names |
| `_asdict()` | dict of fields |
| `_replace(**kw)` | copy with changes |
| `_make(iterable)` | class method building from an iterable |
| `_field_defaults` | defaults as a dict |

```python
s = Student("Ravi", 14, 9)
print(Student._fields, s._asdict(), s._replace(age=15), Student._make(["Meera", 16, 11]))
```

```text
('name', 'age', 'grade') {'name': 'Ravi', 'age': 14, 'grade': 9} Student(name='Ravi', age=15, grade=9) Student(name='Meera', age=16, grade=11)
```

### Still a tuple

```python
print(isinstance(p, tuple), p == (3, 4), len(p), hash(p) == hash((3, 4)))
```

```text
True True 2 True
```

### Immutable

```python
p.x = 10
```

```text
AttributeError: can't set attribute
```

---

## 5. Syntax and rules

```python
from collections import namedtuple
Name = namedtuple("Name", ["f1", "f2"], defaults=[...], rename=False)
Name = namedtuple("Name", "f1 f2")        # space/comma separated
```

---

## 6. Parameters and return values

- `typename`: class name.
- `field_names`: list of strings or one string.
- `defaults`: iterable of default values for the rightmost fields.
- `rename=True`: invalid names become `_0`, `_1`, ...

---

## 7. My practical examples

### Example 1: rename option

```python
Odd = namedtuple("Odd", ["class", "a", "a"], rename=True)
print(Odd._fields)
```

```text
('_0', 'a', '_2')
```

### Example 2: Tuple equality surprises

```python
A = namedtuple("A", "v")
B = namedtuple("B", "v")
print(A(1) == B(1), A(1) == (1,))
```

```text
True True
```

### Example 3: Adding methods through subclassing

```python
class Vec(namedtuple("Vec", "x y")):
    __slots__ = ()
    def length(self): return (self.x ** 2 + self.y ** 2) ** 0.5
print(Vec(3, 4).length())
```

```text
5.0
```

### Example 4: Practice

Return a `MinMax(min, max)` named tuple from a function and unpack it at the call site.

---

## 8. Common mistakes

### Mistake 1: Expecting mutability.

Assignment raises `AttributeError`. Use `_replace` to create a changed copy.

### Mistake 2: Comparing different named tuples.

`A(1) == B(1)` is `True` because they are tuples with equal values. If type matters, check the class.

### Mistake 3: Giving wrong number of arguments.

`Point(1)` raises `TypeError: missing 1 required positional argument`.

### Mistake 4: Using an invalid field name.

Keywords, duplicates and names starting with `_` raise `ValueError` unless `rename=True`.

---

## 9. Edge cases

### 1. Memory.

Named tuples have no per-instance dict, so they are as small as tuples.

### 2. Pickle and copy work.

Name the class the same as the variable so pickle can find it.

### 3. No type information.

Use `typing.NamedTuple` for annotations.

### 4. Unpacking with `*`.

`x, *rest = p` works as for tuples.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| typing.NamedTuple | Annotated version |
| @dataclass | Mutable alternative |
| Tuples | Parent type |
| asdict() | Dataclass equivalent |
| Frozen Dataclasses | Immutable alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and use named tuples.
- [ ] I can explain `_replace`, `_asdict`, `_make`.
