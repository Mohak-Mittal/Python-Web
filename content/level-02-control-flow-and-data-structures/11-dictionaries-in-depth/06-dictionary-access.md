---
title: "Dictionary Access"
type: python-concept
level: 2
topic: 11
tags: [dictionary-access]
---

## 1. What is it?

**Dictionary access means reading a value by its key. Use `d[key]` or the safer `d.get(key)`.**

```python
d = {"name": "Asha"}
print(d["name"])
print(d.get("age"))
print(d.get("age", 0))
```

Output:

```text
Asha
None
0
```

---

## 2. Why does it exist?

Reading data is the main reason to use a dictionary. The two forms differ in how they handle missing keys.

---

## 3. When should I use it?

Use `d[key]` when the key must exist. Use `get` when it might not.

---

## 4. How does it work?

```python
d = {"a": 1}
print(d["a"])                 # 1
# d["z"]                      # KeyError: 'z'
print(d.get("z"))             # None
print(d.get("z", "none"))     # none
print("z" in d)               # False
```

### Check then read

```python
if "z" in d:
    print(d["z"])
```

### Try/except

```python
try:
    v = d["z"]
except KeyError:
    v = 0
```

### Nested

```python
data = {"user": {"name": "Asha"}}
print(data["user"]["name"])
print(data.get("user", {}).get("email", "n/a"))
```

### `setdefault` and `defaultdict`

```python
d.setdefault("z", 0)          # reads or creates
```

---

## 5. Syntax and rules

```text
d[key]
d.get(key[, default])
key in d
```

---

## 6. Parameters and return values

`get(key, default=None)` returns the value or the default (never raises `KeyError`).

---

## 7. My practical examples

### Example 1: Safe read

```python
config = {"debug": True}
print(config.get("timeout", 30))
```

### Example 2: Counting

```python
counts = {}
for ch in "hello":
    counts[ch] = counts.get(ch, 0) + 1
print(counts)
```

### Example 3: Nested safely

```python
user = {"profile": {}}
print(user.get("profile", {}).get("city", "unknown"))
```

### Example 4: Practice

Ask the user for a key and print its value or a friendly message.

---

## 8. Common mistakes

### Mistake 1: Using `d[key]` for maybe-missing keys.

### Mistake 2: Forgetting that `get` returns `None` by default.

### Mistake 3: Using `get` when `None` is a valid value.

---

## 9. Edge cases

### 1. `get` never inserts the key.

### 2. `d[key]` on a `defaultdict` creates the key.

### 3. Lookup is O(1) on average.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| get() | Safe read |
| setdefault() | Read or create |
| Nested Dictionaries | Deep reads |
| KeyError | Missing key error |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read with `[]` and `get`.
- [ ] I handle missing keys.
