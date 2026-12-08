---
title: "replace()"
type: python-function
level: 5
topic: 24
tags: [replace]
---

## 1. What is it?

**`dataclasses.replace(obj, **changes)` creates a **new** instance of the same dataclass with some fields changed. The original is untouched.**

```python
from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Point:
    x: int
    y: int

p = Point(1, 2)
q = replace(p, y=10)
print(p, q)
```

```text
Point(x=1, y=2) Point(x=1, y=10)
```

---

## 2. Why does it exist?

Immutable objects cannot be edited, so you need a clean way to make "the same, but with one change". `replace` also works for mutable classes when you want a modified copy.

---

## 3. When should I use it?

Use it with frozen dataclasses, for "what if" copies, and in functional-style code.

---

## 4. How does it work?

### How it works

It reads every `init=True` field from the old object, applies your changes, and calls the class constructor `Class(**fields)`. That means `__init__` and `__post_init__` run again, so validation happens again.

```python
@dataclass
class Rect:
    w: int
    h: int
    def __post_init__(self):
        if self.w <= 0: raise ValueError("w must be positive")

print(replace(Rect(2, 3), h=10))
```

```text
Rect(w=2, h=10)
```

```python
replace(Rect(2, 3), w=-1)
```

```text
ValueError: w must be positive
```

### Shallow copy

```python
@dataclass
class Team:
    members: list
t1 = Team(["a"])
t2 = replace(t1, members=t1.members)
t2.members.append("b")
print(t1.members)
```

```text
['a', 'b']
```

Unchanged fields are shared with the original, not copied.

### Fields with `init=False`

They cannot be passed to `replace`; they are recalculated by `__post_init__`.

---

## 5. Syntax and rules

```python
replace(obj, **changes)
```

---

## 6. Parameters and return values

- `obj`: dataclass instance.
- `**changes`: field names and new values.
- Returns a new instance.

---

## 7. My practical examples

### Example 1: Unknown field

```python
replace(p, z=3)
```

```text
TypeError: Point.__init__() got an unexpected keyword argument 'z'
```

### Example 2: init=False field

```python
from dataclasses import field
@dataclass
class D:
    a: int
    b: int = field(init=False, default=0)
replace(D(1), b=5)
```

```text
ValueError: field b is declared with init=False, it cannot be specified with replace()
```

### Example 3: Immutable update in a loop

```python
history = [p]
for i in range(3):
    history.append(replace(history[-1], x=history[-1].x + 1))
print(history)
```

```text
[Point(x=1, y=2), Point(x=2, y=2), Point(x=3, y=2), Point(x=4, y=2)]
```

### Example 4: Practice

Write a `move(point, dx, dy)` function that returns a new frozen point using `replace`.

---

## 8. Common mistakes

### Mistake 1: Expecting it to change the original.

`replace` returns a new object; reassign the result.

### Mistake 2: Passing `init=False` fields.

`ValueError: field b is declared with init=False, it cannot be specified with replace()`.

### Mistake 3: Forgetting `InitVar` values.

They must be given again, because the original object does not store them.

### Mistake 4: Assuming a deep copy.

Nested lists and dicts are shared with the original. Copy them yourself when needed.

---

## 9. Edge cases

### 1. Validation runs again.

`__post_init__` is called on the new object.

### 2. Python 3.13 adds `copy.replace`.

In 3.12 use `dataclasses.replace`.

### 3. Works with slotted and frozen classes.

No `__dict__` needed.

### 4. Not a method.

Define your own `with_x()` methods that call `replace` for a nicer API.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Frozen Dataclasses | Main use |
| __post_init__() | Runs again |
| InitVar | Must be repeated |
| copy module | Other copies |
| asdict() | Conversion |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can update frozen dataclasses with `replace`.
- [ ] I can explain its shallow-copy behaviour.
