---
title: "Unpickling"
type: python-concept
level: 4
topic: 20
tags: [unpickling]
---

## 1. What is it?

**Unpickling reads a byte stream produced by pickle and rebuilds the original objects with `pickle.load()` or `pickle.loads()`.**

```python
import pickle

with open("obj.pkl", "rb") as f:
    obj = pickle.load(f)
```

---

## 2. Why does it exist?

Saved objects are only useful when they can be loaded again.

---

## 3. When should I use it?

Use it only for data you created or fully trust.

---

## 4. How does it work?

### What happens

Python reads opcodes from the stream, imports the classes it names and creates the objects. During this, **arbitrary callables can be executed**.

### Functions

```python
pickle.load(file)
pickle.loads(bytes_data)
```

### Requirements

- The class definitions (modules) must be importable.
- Protocol and Python versions must be compatible.

### Errors

```python
import pickle
try:
    pickle.loads(b"not a pickle")
except pickle.UnpicklingError as e:
    print("bad data")
except (EOFError, AttributeError, ImportError) as e:
    print("problem:", type(e).__name__)
```

### Restricting what can be loaded

```python
import io, pickle

class SafeUnpickler(pickle.Unpickler):
    ALLOWED = {("builtins", "list"), ("builtins", "dict"), ("builtins", "set")}
    def find_class(self, module, name):
        if (module, name) in self.ALLOWED:
            return super().find_class(module, name)
        raise pickle.UnpicklingError(f"forbidden: {module}.{name}")

def safe_loads(data):
    return SafeUnpickler(io.BytesIO(data)).load()
```

### Better for untrusted data

Use JSON or another data-only format, plus signatures (`hmac`) to prove data came from you.

---

## 5. Syntax and rules

```text
pickle.load(file)   pickle.loads(data)   pickle.Unpickler.find_class
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Round trip

```python
import pickle
data = pickle.dumps({"x": (1, 2)})
print(pickle.loads(data))
```

### Example 2: Bad data

```python
import pickle
try:
    pickle.loads(b"junk")
except pickle.UnpicklingError:
    print("not a pickle")
```

### Example 3: Safe loader

```python
import io, pickle
class SafeLoader(pickle.Unpickler):
    def find_class(self, module, name):
        raise pickle.UnpicklingError("blocked")
try:
    SafeLoader(io.BytesIO(pickle.dumps(len))).load()
except pickle.UnpicklingError as e:
    print(e)
```

### Example 4: Practice

Write a function that loads a pickle and falls back to defaults if the file is missing or corrupt.

---

## 8. Common mistakes

### Mistake 1: Unpickling data from the internet.

### Mistake 2: Class definitions missing at load time.

### Mistake 3: Ignoring version compatibility.

---

## 9. Edge cases

### 1. Unpickling can run any importable function.

### 2. `restricted` unpicklers reduce risk but are not bulletproof.

### 3. Signing data with `hmac` verifies origin.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Pickle Security | Risks |
| Pickling | Writing |
| hmac (Level 09) | Signing data |
| JSON | Safe format |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can unpickle trusted data safely.
- [ ] I can write a restricted unpickler.
