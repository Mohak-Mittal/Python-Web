---
title: "Structural Pattern Matching"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**Structural pattern matching (`match`/`case`, 3.10+) compares a value against shapes and binds parts of it to names.**

```python
def describe(p):
    match p:
        case (0, 0):
            return "origin"
        case (x, 0):
            return f"on x-axis at {x}"
        case {"name": name}:
            return f"named {name}"
        case [first, *rest]:
            return f"starts {first}, {len(rest)} more"
        case _:
            return "other"

for v in [(0, 0), (4, 0), {"name": "Ada"}, [1, 2, 3], 9]:
    print(describe(v))
```

```text
origin
on x-axis at 4
named Ada
starts 1, 2 more
other
```

---

## 2. Why does it exist?
It replaces long `if/elif` chains that poke into tuples, lists and dicts, like sorting mail by its envelope layout.

---

## 4. How does it work?
Patterns can be literals, captures, sequences, mappings, class patterns (`Point(x=0)`), alternatives (`1 | 2`) and can have guards (`case n if n > 5`). `_` is the wildcard. A bare name captures; it never compares.
> ⚠️ **Watch out:** `case RED:` captures into `RED`. Use a dotted name like `Color.RED` to compare.

---

## 7. My practical examples
### Example 4: Practice
Match a command like `["go", "north"]` or `["quit"]` with two cases.

---

## 8. Common mistakes
### Mistake 1: Treating a bare name as a constant
It matches anything and rebinds the name.

---

## 10. Related concepts
- Advanced Unpacking
- Assignment Expressions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
