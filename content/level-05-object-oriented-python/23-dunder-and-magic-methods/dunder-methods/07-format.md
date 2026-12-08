---
title: "__format__()"
type: python-method
level: 5
topic: 23
tags: [format]
---

## 1. What is it?

**`__format__(self, spec)` controls how an object is shown by `format(obj, spec)` and by f-strings with a format spec, like `f"{obj:>10}"`.**

```python
class Money:
    def __init__(self, amt): self.amt = amt
    def __format__(self, spec):
        if spec == "short":
            return f"{self.amt:.0f}"
        return f"{self.amt:,.2f}"

m = Money(1234.5)
print(f"{m}", f"{m:short}", format(m, ""))
```

```text
1,234.50 1234 1,234.50
```

---

## 2. Why does it exist?

Built-ins accept specs like `.2f` or `>8`. `__format__` lets your own types define similar mini-languages (dates use `%Y-%m-%d`).

---

## 3. When should I use it?

Define it when objects need several display styles chosen by the caller. For one fixed style, `__str__` is enough.

---

## 4. How does it work?

### What happens in `f"{obj:spec}"`

1. Python calls `format(obj, "spec")`.
2. That calls `type(obj).__format__(obj, "spec")`.
3. The default `object.__format__` accepts only an **empty** spec (and then returns `str(obj)`), otherwise raises `TypeError`.

### Delegating to a built-in

```python
class Temp:
    def __init__(self, c): self.c = c
    def __format__(self, spec):
        return format(self.c, spec) + " C"

print(f"{Temp(21.456):.1f}")
```

```text
21.5 C
```

### Conversions `!r`, `!s`

`f"{obj!r}"` calls `repr` first and then formats the resulting **string**, so `__format__` is bypassed.

```python
class T:
    def __format__(self, spec): return "formatted"
    def __repr__(self): return "T()"
print(f"{T()}", f"{T()!r}")
```

```text
formatted T()
```

---

## 5. Syntax and rules

```python
def __format__(self, format_spec: str) -> str:
    ...
```

---

## 6. Parameters and return values

- `format_spec`: the text after the colon (empty string if none).
- Must return a `str`.

---

## 7. My practical examples

### Example 1: Datetime style

```python
from datetime import date
d = date(2025, 3, 9)
print(f"{d:%d %b %Y}", format(d, "%A"))
```

```text
09 Mar 2025 Sunday
```

### Example 2: Default rejects specs

```python
class Plain: pass
format(Plain(), ">10")
```

```text
TypeError: unsupported format string passed to Plain.__format__
```

### Example 3: Alignment through delegation

```python
class Tag:
    def __init__(self, t): self.t = t
    def __format__(self, spec): return format(self.t, spec)
print(f"[{Tag('hi'):>6}]", f"[{Tag('hi'):<6}]")
```

```text
[    hi] [hi    ]
```

### Example 4: Practice

Add `__format__` to a `Duration(seconds)` class supporting specs `"s"`, `"m"` and `"hms"`.

---

## 8. Common mistakes

### Mistake 1: Ignoring the spec.

If you always return the same text, users who pass `:>10` get no alignment and no error.

### Mistake 2: Returning non-strings.

`__format__` must return `str`.

### Mistake 3: Defining only `__str__` and expecting specs to work.

Non-empty specs raise `TypeError` unless `__format__` handles them.

### Mistake 4: Raising unclear errors.

For unknown specs raise `ValueError(f"Unknown format code {spec!r}")`.

---

## 9. Edge cases

### 1. `str.format` uses it too.

`"{:>5}".format(obj)` calls `__format__` the same way.

### 2. Nested specs.

Specs can contain fields: `f"{x:{width}}"` builds the spec first.

### 3. `__format__` is on the type.

Special method lookup applies.

### 4. Dataclasses do not generate it.

Only `__repr__`, `__eq__` and `__init__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __str__() | Default text |
| __repr__() | Debug text |
| Strings | Formatting mini-language |
| Dunder Methods Overview | Text family |
| datetime | Real-world example |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can support at least two format specs in my class.
- [ ] I can delegate to a built-in format.
