---
title: "**kwargs"
type: python-concept
level: 3
topic: 13
tags: [kwargs]
---

## 1. What is it?

**`kwargs` collects extra keyword arguments into a dictionary.**

```python
def profile(**info):
    return info

print(profile(name="Asha", age=21))
```

Output:

```text
{'name': 'Asha', 'age': 21}
```

---

## 2. Why does it exist?

It supports flexible options and lets wrappers pass unknown settings through.

---

## 3. When should I use it?

Use it for optional settings, configuration and forwarding arguments to other functions.

---

## 4. How does it work?

```python
def show(**kwargs):
    for key, value in kwargs.items():
        print(key, "=", value)

show(a=1, b=2)
```

### In a call, `**` spreads a dictionary

```python
opts = {"sep": "-", "end": "!\n"}
print("a", "b", **opts)
```

### Mix with others

```python
def f(a, b=2, **extra):
    return a, b, extra

print(f(1, c=3))           # (1, 2, {'c': 3})
```

### Keys must be strings in calls

```python
# f(**{1: "x"})            # TypeError
```

### Pass on

```python
def wrapper(*args, **kwargs):
    return sorted(*args, **kwargs)
print(wrapper([3, 1, 2], reverse=True))
```

---

## 5. Syntax and rules

```text
def f(**kwargs):
f(**dictionary)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Settings

```python
def make_user(name, **extras):
    return {"name": name, **extras}
print(make_user("Asha", age=21, city="Delhi"))
```

### Example 2: Update defaults

```python
def configure(**overrides):
    cfg = {"debug": False, "port": 80}
    cfg.update(overrides)
    return cfg
print(configure(port=8080))
```

### Example 3: HTML

```python
def tag(name, **attrs):
    attr = "".join(f' {k}="{v}"' for k, v in attrs.items())
    return f"<{name}{attr}>"
print(tag("img", src="a.png"))
```

### Example 4: Practice

Write a function that prints any keyword arguments sorted by name.

---

## 8. Common mistakes

### Mistake 1: Parameters after `**kwargs`.

### Mistake 2: Non-string keys in `**` calls.

### Mistake 3: Duplicate keys when mixing `**` dicts.

---

## 9. Edge cases

### 1. `kwargs` is a new dict each call.

### 2. Order of keywords is preserved.

### 3. Must come last in the parameter list.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| *args | Positionals |
| Keyword Arguments | By name |
| Dictionary Unpacking with ** | Spread dicts |
| Parameter Ordering | `**kwargs` last |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can collect and forward keyword arguments.
- [ ] I place `**kwargs` last.
