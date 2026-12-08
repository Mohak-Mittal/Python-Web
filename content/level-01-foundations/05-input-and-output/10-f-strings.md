---
title: "F-Strings"
type: python-concept
level: 1
topic: 5
tags: [f-strings]
---

## 1. What is it?

**An f-string (formatted string literal) is a string that starts with `f` and can hold Python expressions inside `{}`.**

```python
name = "Asha"
age = 20
print(f"{name} is {age} years old")
```

Output:

```text
Asha is 20 years old
```

---

## 2. Why does it exist?

F-strings are the easiest and fastest way to combine text and values. They were added in Python 3.6 and are now the recommended style.

---

## 3. When should I use it?

Use them for almost all message building: output, logs (carefully), file names, SQL-like text (be careful), and reports.

---

## 4. How does it work?

### Expressions inside braces

```python
a, b = 3, 4
print(f"{a} + {b} = {a + b}")
print(f"Upper: {'python'.upper()}")
print(f"Max: {max(a, b)}")
print(f"Even? {a % 2 == 0}")
```

### Format specs after a colon

```python
pi = 3.14159265
print(f"{pi:.2f}")          # 3.14
print(f"{1234567:,}")       # 1,234,567
print(f"{5:03d}")           # 005
print(f"{0.25:.0%}")        # 25%
```

### Debug with `=`

```python
x = 10
print(f"{x=}")              # x=10
print(f"{x * 2 = }")        # x * 2 = 20
```

### Conversions

```python
text = "hi"
print(f"{text!r}")          # 'hi'
```

### Dictionaries and quotes

```python
user = {"name": "Ravi"}
print(f"Hello, {user['name']}")      # use different quotes inside
```

### Literal braces

```python
print(f"{{value}} is {5}")           # {value} is 5
```

### Multi-line

```python
name, total = "Asha", 99.5
message = (
    f"Dear {name},\n"
    f"Your total is {total:.2f}."
)
print(message)
```

### Calling functions and methods

```python
from datetime import date
print(f"Year: {date.today().year >= 2024}")
```

---

## 5. Syntax and rules

```text
f"text {expression!conversion:format_spec} text"
```

- Prefix: `f` or `F` (also `rf` for raw f-strings).
- Inside braces: any Python expression.

---

## 6. Parameters and return values

Not applicable. See the Format Specifications note for what can follow the colon.

---

## 7. My practical examples

### Example 1: Greeting

```python
name = input("Name: ")
print(f"Welcome, {name.title()}!")
```

### Example 2: Invoice line

```python
item, qty, price = "Pen", 3, 12.5
print(f"{item:<10}{qty:>3} x {price:>6.2f} = {qty * price:>7.2f}")
```

Output:

```text
Pen         3 x  12.50 =   37.50
```

### Example 3: Debug

```python
total = 0
for n in [4, 6]:
    total += n
    print(f"{n=} {total=}")
```

### Example 4: Practice

Print a multiplication table for 7 with each line formatted like `7 x 3 = 21`.

---

## 8. Common mistakes

### Mistake 1: Forgetting the `f` prefix

`"{x}"` prints `{x}`.

### Mistake 2: Same quote type inside

In older Python, `f"{d["a"]}"` fails (it is allowed in 3.12+). Use different quotes.

### Mistake 3: Putting untrusted text in the template

The braces are code. Only insert values, never build the f-string from user input.

---

## 9. Edge cases

### 1. Evaluated at that moment

Not reusable as a template.

### 2. Backslashes in expressions

Not allowed before Python 3.12.

### 3. Nested f-strings

Allowed but hard to read.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| str.format() | Older but reusable |
| Percent Formatting | Oldest style |
| Advanced F-Strings | Nested specs, `=` and more |
| Format Specifications | What goes after the colon |
| repr() versus str() | `!r` and `!s` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use f-strings with expressions and specs.
- [ ] I can debug with `=`.
- [ ] I avoid building f-strings from user input.
