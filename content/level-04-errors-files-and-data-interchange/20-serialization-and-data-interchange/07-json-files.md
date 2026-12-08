---
title: "JSON Files"
type: python-concept
level: 4
topic: 20
tags: [json-files]
---

## 1. What is it?

**JSON files store JSON text on disk. Use `json.dump()` to write and `json.load()` to read, with `encoding="utf-8"`.**

```python
import json

settings = {"theme": "dark", "size": 12}

with open("settings.json", "w", encoding="utf-8") as f:
    json.dump(settings, f, indent=2)

with open("settings.json", encoding="utf-8") as f:
    loaded = json.load(f)
```

---

## 2. Why does it exist?

Settings, caches and results are commonly saved as JSON files.

---

## 3. When should I use it?

Use for small to medium data. For large datasets use JSON Lines, a database or a streaming parser.

---

## 4. How does it work?

### Patterns

```python
import json
from pathlib import Path

# helper functions
def save(path, data):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

def load(path, default=None):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return default
    except json.JSONDecodeError:
        return default
```

### Path shortcuts

```python
Path("s.json").write_text(json.dumps(data, indent=2), encoding="utf-8")
data = json.loads(Path("s.json").read_text(encoding="utf-8"))
```

### Safe writing

Write to a temp file, then `os.replace` it, so a crash does not leave a half-written file.

### JSON Lines

```python
with open("events.jsonl", "a", encoding="utf-8") as f:
    f.write(json.dumps({"event": "start"}) + "\n")

with open("events.jsonl", encoding="utf-8") as f:
    events = [json.loads(line) for line in f]
```

### Pitfalls

- `json.load` needs a file in text mode.
- Appending a second object to a `.json` file breaks it.

---

## 5. Syntax and rules

```text
json.dump(obj, fp)   json.load(fp)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Save and load

```python
import json
with open("cfg.json", "w", encoding="utf-8") as f:
    json.dump({"a": [1, 2]}, f)
print(json.load(open("cfg.json", encoding="utf-8")))
```

### Example 2: Missing file default

```python
def load_or(path, default):
    try:
        return json.load(open(path, encoding="utf-8"))
    except FileNotFoundError:
        return default
print(load_or("nothing.json", {}))
```

### Example 3: JSON Lines

```python
with open("ev.jsonl", "w", encoding="utf-8") as f:
    for i in range(2):
        f.write(json.dumps({"i": i}) + "\n")
print([json.loads(l) for l in open("ev.jsonl", encoding="utf-8")])
```

### Example 4: Practice

Create a to-do list program that stores tasks in a JSON file.

---

## 8. Common mistakes

### Mistake 1: Appending to a `.json` file.

### Mistake 2: Forgetting `encoding`.

### Mistake 3: Not handling missing or broken files.

---

## 9. Edge cases

### 1. Pretty printing costs space.

### 2. Crashes during writing can corrupt files.

### 3. Binary mode with `json.load` also works in recent versions but text mode is standard.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| open() / with | File handling |
| JSON Formatting | Pretty output |
| pathlib | `read_text` |
| Deserialization | Concept |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can save and load JSON files.
- [ ] I handle missing and invalid files.
