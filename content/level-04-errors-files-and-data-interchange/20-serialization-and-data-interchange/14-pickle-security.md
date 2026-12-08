---
title: "Pickle Security"
type: python-concept
level: 4
topic: 20
tags: [pickle-security]
---

## 1. What is it?

**Pickle security: unpickling data can run arbitrary code. Never unpickle data from an untrusted or unauthenticated source.**

```python
import pickle, os

class Evil:
    def __reduce__(self):
        return (os.system, ("echo you have been hacked",))

payload = pickle.dumps(Evil())
# pickle.loads(payload)      # would run the command!
```

---

## 2. Why does it exist?

Pickle was designed for Python objects, not for safe data exchange. The format can call functions during loading.

---

## 3. When should I use it?

Remember it before loading any pickle from files, networks, user uploads or caches that others can write.

---

## 4. How does it work?

### The risk

A malicious pickle can run any code with the permissions of your program: delete files, steal data, install malware.

### Safer rules

1. **Never** unpickle untrusted data.
2. Use **JSON**, MessagePack or Protocol Buffers for data exchange.
3. If you must use pickle, **sign** the data and verify before loading:

```python
import hmac, hashlib, pickle

KEY = b"secret-key"

def dumps_signed(obj):
    data = pickle.dumps(obj)
    sig = hmac.new(KEY, data, hashlib.sha256).digest()
    return sig + data

def loads_signed(blob):
    sig, data = blob[:32], blob[32:]
    expected = hmac.new(KEY, data, hashlib.sha256).digest()
    if not hmac.compare_digest(sig, expected):
        raise ValueError("bad signature")
    return pickle.loads(data)
```

4. Restrict classes with a custom `Unpickler.find_class`.
5. Keep pickle files in protected folders.

### Related risks

- `shelve` and `joblib` use pickle internally.
- Loading machine-learning models from unknown sources.
- `yaml.load` without a safe loader.
- `eval()` on data.

### Detection

`pickletools.dis(data)` shows what a pickle would do (without running it).

---

## 5. Syntax and rules

```text
never pickle.load(untrusted)   hmac signature   find_class whitelist   pickletools.dis
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Inspect safely

```python
import pickle, pickletools
pickletools.dis(pickle.dumps([1, 2]))
```

### Example 2: Signed data

```python
import hmac, hashlib
key = b"k"
data = b"payload"
sig = hmac.new(key, data, hashlib.sha256).hexdigest()
print(hmac.compare_digest(sig, hmac.new(key, data, hashlib.sha256).hexdigest()))
```

### Example 3: Safe alternative

```python
import json
print(json.loads(json.dumps({"a": [1, 2]})))
```

### Example 4: Practice

Replace a pickle-based cache with a JSON-based one and list what types you must convert.

---

## 8. Common mistakes

### Mistake 1: Trusting local files that others can modify.

### Mistake 2: Pickles in downloads.

### Mistake 3: Assuming restrictions make it fully safe.

---

## 9. Edge cases

### 1. The docs warn clearly: only unpickle trusted data.

### 2. Signing proves integrity, not safety of your own code.

### 3. Sandboxing the process adds protection.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Unpickling | How loading works |
| JSON | Safe format |
| hmac (Level 09) | Signatures |
| Security Concepts (Level 11) | Wider context |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand the pickle risk.
- [ ] I choose safer formats.
