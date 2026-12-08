---
title: "JSON Formatting"
type: python-concept
level: 4
topic: 20
tags: [json-formatting]
---

## 1. What is it?

**JSON formatting controls how the JSON text looks: indentation, sorting keys, compact output and Unicode handling.**

```python
import json

data = {"b": [1, 2], "a": {"x": "é"}}
print(json.dumps(data, indent=2, sort_keys=True, ensure_ascii=False))
```

Output:

```text
{
  "a": {
    "x": "é"
  },
  "b": [
    1,
    2
  ]
}
```

---

## 2. Why does it exist?

Readable output helps humans and version control; compact output saves space in transfers.

---

## 3. When should I use it?

Use `indent` for files people read, compact `separators` for network messages, `sort_keys` for stable diffs.

---

## 4. How does it work?

### Options

| Option | Effect |
|---|---|
| `indent=2` | Pretty print with 2 spaces (or a string like `"\t"`) |
| `sort_keys=True` | Alphabetical keys |
| `separators=(",", ":")` | Compact, no spaces |
| `ensure_ascii=False` | Write non-ASCII characters as they are |
| `default=func` | Handle unknown types |
| `allow_nan=False` | Reject NaN/Infinity |

```python
print(json.dumps({"a": 1, "b": 2}))                           # {"a": 1, "b": 2}
print(json.dumps({"a": 1, "b": 2}, separators=(",", ":")))    # {"a":1,"b":2}
print(json.dumps("é"))                                        # "\u00e9"
```

### Pretty print a JSON string

```python
text = '{"a":1,"b":[1,2]}'
print(json.dumps(json.loads(text), indent=4))
```

### Command line

```text
python -m json.tool --indent 2 --sort-keys data.json
```

### Print Python objects (not JSON)

```python
import pprint
pprint.pprint({"a": [1, 2]})
```

### Tip

Use `indent=2` and `sort_keys=True` for files in version control: diffs show only real changes.

---

## 5. Syntax and rules

```text
json.dumps(obj, indent=2, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Compact

```python
import json
print(json.dumps([1, 2, {"a": None}], separators=(",", ":")))
```

### Example 2: Tabs

```python
print(json.dumps({"a": 1}, indent="\t"))
```

### Example 3: Sorted

```python
print(json.dumps({"z": 1, "a": 2}, sort_keys=True))
```

### Example 4: Practice

Re-format a minified JSON string into a readable, sorted, indented version.

---

## 8. Common mistakes

### Mistake 1: Using `print(dict)` and calling it JSON.

### Mistake 2: Large indentation increasing file size.

### Mistake 3: Forgetting `ensure_ascii=False`.

---

## 9. Edge cases

### 1. `indent=0` still adds newlines.

### 2. `sort_keys` fails for mixed key types.

### 3. `json.tool` validates too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| JSON Encoding | `dumps` |
| JSON Files | Saving |
| pprint | Python pretty-printing |
| json Module | Options |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can format JSON output.
- [ ] I choose readable vs compact output.
