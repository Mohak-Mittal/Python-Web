---
title: "Pickle"
type: python-concept
level: 4
topic: 20
tags: [pickle]
---

## 1. What is it?

**Pickle is Python's built-in binary format for saving almost any Python object (lists, dicts, classes, functions by name).**

```python
import pickle

data = {"scores": [90, 85], "name": "Asha"}
with open("data.pkl", "wb") as f:
    pickle.dump(data, f)

with open("data.pkl", "rb") as f:
    print(pickle.load(f))
```

---

## 2. Why does it exist?

It saves and restores Python objects with no conversion code, keeping types such as `tuple`, `set` and custom classes.

---

## 3. When should I use it?

Use for trusted, Python-only data: caches, machine learning models, temporary state. Do not use it for untrusted input or long-term cross-language storage.

---

## 4. How does it work?

### Features

- Binary format (open files with `"wb"` / `"rb"`).
- Handles most built-in types, nested objects, instances of classes (by importing them).
- Preserves shared references and cycles.
- Python-specific and version-dependent (protocols).

### Protocols

| Protocol | Python | Notes |
|---|---|---|
| 0–2 | old | text-ish, compatible |
| 3 | 3.0+ | bytes support |
| 4 | 3.4+ | large objects |
| 5 | 3.8+ | out-of-band buffers |

`pickle.HIGHEST_PROTOCOL` and `pickle.DEFAULT_PROTOCOL`.

### Not picklable

Open files, sockets, locks, lambdas, local functions, generators.

### Functions

| Function | Meaning |
|---|---|
| `pickle.dumps(obj)` | object to bytes |
| `pickle.loads(data)` | bytes to object |
| `pickle.dump(obj, f)` | to file |
| `pickle.load(f)` | from file |

### Security

Unpickling can execute code. Only load pickles you created or fully trust.

### Alternatives

JSON (safe, portable), `shelve`, SQLite, `joblib` (large arrays).

---

## 5. Syntax and rules

```text
pickle.dump(obj, file)   pickle.load(file)   pickle.dumps()   pickle.loads()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Bytes

```python
import pickle
b = pickle.dumps([1, (2, 3), {"a": {4, 5}}])
print(type(b).__name__, pickle.loads(b))
```

### Example 2: Class

```python
import pickle
class P:
    def __init__(self, x): self.x = x
p = pickle.loads(pickle.dumps(P(7)))
print(p.x)
```

### Example 3: Unpicklable

```python
import pickle
try:
    pickle.dumps(lambda x: x)
except Exception as e:
    print(type(e).__name__)
```

### Example 4: Practice

Save a dictionary of Python objects with pickle and load it back in a new run.

---

## 8. Common mistakes

### Mistake 1: Loading untrusted pickles.

### Mistake 2: Using text-mode files.

### Mistake 3: Relying on pickle across Python versions or code changes.

---

## 9. Edge cases

### 1. Class definitions must be importable when loading.

### 2. Renaming a class breaks old pickles.

### 3. Pickles are not human-readable.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Pickling | Writing |
| Unpickling | Reading |
| Pickle Security | Risks |
| JSON | Safe alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can pickle and unpickle objects.
- [ ] I know when not to use pickle.
