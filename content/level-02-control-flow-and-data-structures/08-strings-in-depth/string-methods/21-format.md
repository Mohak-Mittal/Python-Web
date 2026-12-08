---
title: "format()"
type: python-method
level: 2
topic: 8
tags: [format]
---

## 1. What is it?

**`format()` fills `{}` placeholders in a string with values.**

```python
print("{} is {} years old".format("Asha", 21))
```

Output:

```text
Asha is 21 years old
```

---

## 2. Why does it exist?

It builds readable text from templates and was the standard before f-strings.

---

## 3. When should I use it?

Use it for reusable templates stored in variables or files. For one-off strings, f-strings are shorter.

---

## 4. How does it work?

```python
print("{0} {1} {0}".format("a", "b"))            # a b a
print("{name} is {age}".format(name="Ravi", age=30))
print("{:.2f}".format(3.14159))                  # 3.14
print("{:>6}|{:<6}|".format("r", "l"))
print("{:,}".format(1234567))                    # 1,234,567
d = {"x": 1}
print("{x}".format(**d))
print("{0.real}".format(3 + 4j))                 # 3.0
print("{{}} braces".format())                    # {} braces
```

See the output-formatting notes for the full format-spec language.

---

## 5. Syntax and rules

```text
template.format(*args, **kwargs)
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `*args` | Values for positional fields |
| `**kwargs` | Values for named fields |

Returns a new `str`.

---

## 7. My practical examples

### Example 1: Receipt line

```python
print("{:<10}{:>8.2f}".format("Pen", 12.5))
```

### Example 2: Template reuse

```python
tpl = "Dear {name}, your order {id} shipped."
print(tpl.format(name="Asha", id=101))
```

### Example 3: Dictionary

```python
person = {"n": "Ravi", "a": 30}
print("{n} ({a})".format(**person))
```

### Example 4: Practice

Format a table of three items with prices to two decimal places.

---

## 8. Common mistakes

### Mistake 1: Too few arguments

`IndexError` or `KeyError`.

### Mistake 2: Mixing `{}` and `{0}`

Not allowed.

### Mistake 3: Forgetting `**` for dictionaries.

---

## 9. Edge cases

### 1. Literal braces need `{{` and `}}`.

### 2. Untrusted templates can expose attributes.

### 3. `format_map` takes a mapping directly.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| F-Strings | Modern alternative |
| format_map() | Mapping version |
| Format Specifications | The spec language |
| Percent Formatting | Older style |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can fill templates with `format`.
- [ ] I can apply format specs.
