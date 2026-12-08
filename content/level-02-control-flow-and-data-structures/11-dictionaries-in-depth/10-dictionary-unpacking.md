---
title: "Dictionary Unpacking"
type: python-concept
level: 2
topic: 11
tags: [dictionary-unpacking]
---

## 1. What is it?

**Dictionary unpacking uses `` to spread a dictionary into keyword arguments or into another dictionary.**

```python
a = {"x": 1}
b = {"y": 2}
print({**a, **b})
```

Output:

```text
{'x': 1, 'y': 2}
```

---

## 2. Why does it exist?

It lets you merge dictionaries and pass dictionary data to functions without writing every key.

---

## 3. When should I use it?

Use it to merge or copy dictionaries, override defaults, and call functions with prepared arguments.

---

## 4. How does it work?

### In a dict literal

```python
defaults = {"color": "red", "size": 10}
custom = {"size": 20}
merged = {**defaults, **custom, "extra": True}
print(merged)       # {'color': 'red', 'size': 20, 'extra': True}
```

Later keys override earlier ones.

### In function calls

```python
def show(name, age):
    print(name, age)

person = {"name": "Asha", "age": 21}
show(**person)
```

### Collect extra keywords

```python
def f(**kwargs):
    return kwargs
print(f(a=1, b=2))             # {'a': 1, 'b': 2}
```

### Unpack in a loop

```python
for key, value in person.items():
    ...
```

### Only string keys in calls

```python
# f(**{1: "a"})                # TypeError
print({**{1: "a"}})            # fine in a dict literal
```

---

## 5. Syntax and rules

```text
{**d1, **d2}
func(**d)
def func(**kwargs):
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Override defaults

```python
settings = {**{"debug": False}, **{"debug": True}}
print(settings)
```

### Example 2: Call with a dict

```python
def area(w, h):
    return w * h

print(area(**{"w": 3, "h": 4}))
```

### Example 3: Copy with changes

```python
user = {"name": "Asha", "role": "user"}
admin = {**user, "role": "admin"}
print(admin)
```

### Example 4: Practice

Merge three dictionaries so that later ones override earlier ones.

---

## 8. Common mistakes

### Mistake 1: Using `*` instead of `**`

`*` gives only keys.

### Mistake 2: Non-string keys in function calls.

### Mistake 3: Missing required arguments.

---

## 9. Edge cases

### 1. Creates a shallow copy.

### 2. Order follows the unpacking order.

### 3. Duplicate keyword arguments in a call raise an error.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Merging | Other ways |
| *args / **kwargs | Functions |
| Iterable Unpacking | `*` for sequences |
| | operator | Merge in 3.9+ |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can merge and call with `**`.
- [ ] I know override order.
