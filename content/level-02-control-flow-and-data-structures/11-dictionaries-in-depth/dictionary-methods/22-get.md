---
title: "get()"
type: python-method
level: 2
topic: 11
tags: [get]
---

## 1. What is it?

**`get(key, default=None)` returns the value for a key, or a default if the key is missing. It never raises `KeyError`.**

```python
d = {"a": 1}
print(d.get("a"))
print(d.get("z"))
print(d.get("z", 0))
```

Output:

```text
1
None
0
```

---

## 2. Why does it exist?

`get()` solves a common dictionary task in one call, so you do not need to write a loop or extra checks.

---

## 3. When should I use it?

Use `get()` whenever its job matches what you need. Check the notes on edge cases first.

---

## 4. How does it work?

```python
d = {"a": None}
print(d.get("a", "x"))       # None (key exists, value is None)
```

`get` does **not** insert the key.

### Counting

```python
counts = {}
for ch in "hello":
    counts[ch] = counts.get(ch, 0) + 1
```

### Nested

```python
cfg = {"db": {"port": 5432}}
print(cfg.get("db", {}).get("port"))
```

---

## 5. Syntax and rules

```text
dict.get(key[, default])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `key` | Key to look up |
| `default` | Returned if missing (default `None`) |

Returns the value or `default`.

---

## 7. My practical examples

### Example 1: Defaults

```python
options = {"size": 12}
print(options.get("font", "Arial"))
```

### Example 2: Counter

```python
c = {}
for w in "a b a".split():
    c[w] = c.get(w, 0) + 1
print(c)
```

### Example 3: Practice

Read a value from a nested dictionary without risking `KeyError`.

---

## 8. Common mistakes

### Mistake 1: Using `d[key]` when the key may be missing.

### Mistake 2: Not knowing `None` vs missing.

### Mistake 3: Expecting it to add the key.

---

## 9. Edge cases

### 1. Default is evaluated even if the key exists.

### 2. Works on any mapping.

### 3. `defaultdict` is an alternative.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Access | Overview |
| setdefault() | Reads and inserts |
| defaultdict | Auto-defaults |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `get()` correctly.
- [ ] I know its return value and edge cases.
