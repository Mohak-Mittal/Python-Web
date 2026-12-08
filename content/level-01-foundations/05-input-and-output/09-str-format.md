---
title: "str.format()"
type: python-method
level: 1
topic: 5
tags: [str-format]
---

## 1. What is it?

**`str.format()` is a string method that fills `{}` placeholders with values.**

```python
print("{} is {} years old".format("Asha", 20))
```

Output:

```text
Asha is 20 years old
```

---

## 2. Why does it exist?

It was introduced as a more powerful replacement for percent formatting. It supports positional and named fields and a full formatting mini-language.

---

## 3. When should I use it?

Use `.format()` for templates stored in variables or files, when reusing a pattern with different data, and when working on code for Python versions older than 3.6.

---

## 4. How does it work?

### Positional

```python
print("{} + {} = {}".format(2, 3, 5))
print("{0} {1} {0}".format("go", "now"))     # go now go
```

### Named

```python
print("{name} scored {marks}".format(name="Ravi", marks=88))
```

### From a dictionary

```python
data = {"name": "Meena", "city": "Pune"}
print("{name} lives in {city}".format(**data))
```

### Attributes and items

```python
class P:
    x, y = 3, 4

print("({0.x}, {0.y})".format(P))
print("first: {0[0]}".format([10, 20]))
```

### With format specs

```python
print("{:>8}|{:<8}|{:^8}|".format("r", "l", "c"))
print("{:.2f}".format(3.14159))
print("{:,}".format(1234567))
print("{:08.3f}".format(3.14159))
```

Output:

```text
       r|l       |   c    |
3.14
1,234,567
0003.142
```

### Reusable template

```python
template = "Dear {name}, your order {order} is {status}."
print(template.format(name="Asha", order=101, status="shipped"))
print(template.format(name="Ravi", order=102, status="pending"))
```

### Literal braces

```python
print("{{literal}} {}".format("value"))     # {literal} value
```

---

## 5. Syntax and rules

```text
"template {field!conversion:format_spec}".format(*args, **kwargs)
```

- `field`: index, name, `name.attr`, or `name[key]`.
- `!r`, `!s`, `!a`: conversions to `repr`, `str`, `ascii`.
- `format_spec`: width, alignment, precision, type.

---

## 6. Parameters and return values

| Part | Example | Meaning |
|---|---|---|
| Index | `{0}` | First positional argument |
| Name | `{name}` | Keyword argument |
| Conversion | `{!r}` | Use `repr()` |
| Spec | `{:>10.2f}` | Right-align, 10 wide, 2 decimals |

---

## 7. My practical examples

### Example 1: Table

```python
rows = [("Pen", 10.5), ("Bag", 899.99)]
for name, price in rows:
    print("{:<10}{:>10.2f}".format(name, price))
```

### Example 2: Repr conversion

```python
print("{!r}".format("hi"))
```

Output:

```text
'hi'
```

### Example 3: Mixed

```python
print("{0:>5} {1:<5} {name}".format(1, 2, name="x"))
```

### Example 4: Practice

Make an invoice template with `{customer}`, `{amount:.2f}` and `{date}` and fill it for three customers.

---

## 8. Common mistakes

### Mistake 1: Wrong number of arguments

`"{} {}".format(1)` raises `IndexError`.

### Mistake 2: Mixing automatic and manual numbering

`"{} {0}"` is an error.

### Mistake 3: Forgetting `**` for dictionaries

Pass `**data`.

---

## 9. Edge cases

### 1. Untrusted templates are risky

A user-supplied template can read attributes of the objects you pass.

### 2. `format()` built-in

`format(3.14159, ".2f")` works on one value.

### 3. f-strings are evaluated immediately

`.format()` can be reused later.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| F-Strings | Newer, evaluated inline |
| Percent Formatting | Older |
| Format Specifications | The mini-language |
| format() | Built-in single value version |
| string.Template | Safer templates for user text |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `.format()` with positions and names.
- [ ] I can reuse templates.
- [ ] I can apply format specs.
