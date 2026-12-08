---
title: "Keyword Arguments"
type: python-concept
level: 3
topic: 13
tags: [keyword-arguments]
---

## 1. What is it?

**Keyword arguments are passed with the parameter name: `name=value`. Their order does not matter.**

```python
def info(name, age, city):
    return f"{name} ({age}) from {city}"

print(info(city="Pune", name="Ravi", age=25))
```

Output:

```text
Ravi (25) from Pune
```

---

## 2. Why does it exist?

Names make calls self-explanatory and prevent mixing up arguments, especially for many parameters.

---

## 3. When should I use it?

Use keyword arguments for optional settings and for functions with several parameters of the same type.

---

## 4. How does it work?

```python
def connect(host, port=80, secure=False):
    return (host, port, secure)

print(connect("site.com", secure=True))       # skip port
print(connect(port=8080, host="x"))           # any order
```

### Rules

1. Keyword arguments come **after** positional ones.
2. A parameter cannot get a value twice.
3. Unknown names raise `TypeError` unless `**kwargs` exists.

```python
# connect("a", host="b")       # TypeError: multiple values for 'host'
# connect("a", speed=1)        # TypeError: unexpected keyword argument
```

### Keyword-only parameters

```python
def log(message, *, level="INFO"):
    return f"[{level}] {message}"

log("started", level="DEBUG")
# log("started", "DEBUG")       # TypeError
```

### Dictionary unpacking

```python
options = {"port": 22, "secure": True}
print(connect("srv", **options))
```

---

## 5. Syntax and rules

```text
f(name=value, other=value)
f(positional, name=value)
f(**dictionary)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Built-in keywords

```python
print("a", "b", sep="-", end="!\n")
```

### Example 2: Sort key

```python
print(sorted(["bb", "a", "ccc"], key=len, reverse=True))
```

### Example 3: Clear calls

```python
def box(width, height, filled=True):
    return (width, height, filled)
print(box(width=3, height=4, filled=False))
```

### Example 4: Practice

Call a four-parameter function using only keyword arguments in a different order.

---

## 8. Common mistakes

### Mistake 1: Positional after keyword.

### Mistake 2: Misspelled keyword

`TypeError`.

### Mistake 3: Duplicate values for one parameter.

---

## 9. Edge cases

### 1. Keyword names must match exactly.

### 2. `**kwargs` accepts any extra names.

### 3. Keyword-only parameters demand names.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Default Arguments | Skippable parameters |
| Keyword-Only Parameters | Force names |
| **kwargs | Collect extra keywords |
| Positional Arguments | By order |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can call functions with keyword arguments.
- [ ] I use `**` to pass dictionaries.
