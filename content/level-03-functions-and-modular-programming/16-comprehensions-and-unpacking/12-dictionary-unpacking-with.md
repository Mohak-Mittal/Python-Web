---
title: "Dictionary Unpacking with **"
type: python-concept
level: 3
topic: 16
tags: [dictionary-unpacking-with]
---

## 1. What is it?

**`` unpacks a dictionary into keyword arguments in a function call, or into key-value pairs in a new dictionary.**

```python
def info(name, age):
    return f"{name} is {age}"

person = {"name": "Asha", "age": 21}
print(info(**person))
```

Output:

```text
Asha is 21
```

---

## 2. Why does it exist?

It lets you pass prepared dictionary data to functions and build new dictionaries from several sources.

---

## 3. When should I use it?

Use it when arguments or settings live in a dictionary, or when copying and combining dictionaries.

---

## 4. How does it work?

### In calls

```python
opts = {"sep": "-", "end": "!\n"}
print("a", "b", **opts)          # a-b!
```

Keys must be strings that match parameter names.

### In dict displays

```python
base = {"a": 1}
extra = {"b": 2}
merged = {**base, **extra, "c": 3}
print(merged)                     # {'a': 1, 'b': 2, 'c': 3}
```

### Override order

Later keys win:

```python
print({**{"x": 1}, **{"x": 2}})   # {'x': 2}
```

### In definitions

```python
def f(**kwargs):
    return kwargs
```

### Errors

```python
# f(**{1: "a"})                   # TypeError: keywords must be strings
# info(**{"name": "A"})           # TypeError: missing 'age'
# info(**person, name="B")        # TypeError: multiple values for 'name'
```

---

## 5. Syntax and rules

```text
func(**dictionary)    {**d1, **d2}    def f(**kwargs)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Call

```python
def area(w, h):
    return w * h
print(area(**{"w": 3, "h": 4}))
```

### Example 2: Copy with change

```python
user = {"name": "Asha", "role": "user"}
admin = {**user, "role": "admin"}
print(admin)
```

### Example 3: Defaults

```python
defaults = {"theme": "light"}
print({**defaults, **{"theme": "dark"}})
```

### Example 4: Practice

Call a function with some arguments from a dictionary and some typed directly.

---

## 8. Common mistakes

### Mistake 1: Using `*` instead of `**`.

### Mistake 2: Non-string keys in calls.

### Mistake 3: Duplicate keyword arguments.

---

## 9. Edge cases

### 1. Shallow copies only.

### 2. Keys are checked at call time.

### 3. Later `**` overrides earlier keys in dict displays.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| **kwargs | Collecting keywords |
| Dictionary Merging with Unpacking | Combining |
| Dictionary Unpacking (Level 02) | Same feature |
| Keyword Arguments | By name |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can spread dictionaries into calls and dicts.
- [ ] I know override order.
