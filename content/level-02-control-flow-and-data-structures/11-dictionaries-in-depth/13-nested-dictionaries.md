---
title: "Nested Dictionaries"
type: python-concept
level: 2
topic: 11
tags: [nested-dictionaries]
---

## 1. What is it?

**A nested dictionary is a dictionary whose values are also dictionaries. It models structured data such as JSON.**

```python
data = {
    "user": {"name": "Asha", "address": {"city": "Delhi"}},
}
print(data["user"]["address"]["city"])
```

Output:

```text
Delhi
```

---

## 2. Why does it exist?

Real data has levels: a user has an address, an order has items. Nesting keeps related data together.

---

## 3. When should I use it?

Use it for records, configuration files and API responses.

---

## 4. How does it work?

### Read safely

```python
print(data.get("user", {}).get("phone", "n/a"))
```

### Add and update

```python
data["user"]["address"]["pin"] = "110001"
data.setdefault("settings", {})["theme"] = "dark"
```

### Loop

```python
for key, sub in data.items():
    if isinstance(sub, dict):
        for k2, v2 in sub.items():
            print(key, k2, v2)
```

### Count recursively

```python
def depth(d):
    return 1 + max((depth(v) for v in d.values() if isinstance(v, dict)), default=0)

print(depth(data))               # 3
```

### Copy

Use `copy.deepcopy` to copy nested dictionaries.

### Convert to JSON

```python
import json
print(json.dumps(data, indent=2))
```

---

## 5. Syntax and rules

```text
d[key1][key2]
d.get(key1, {}).get(key2)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Students

```python
students = {
    "A": {"maths": 90, "science": 85},
    "B": {"maths": 70, "science": 75},
}
for name, marks in students.items():
    print(name, sum(marks.values()) / len(marks))
```

### Example 2: Group data

```python
orders = {}
orders.setdefault("Asha", {}).setdefault("items", []).append("pen")
print(orders)
```

### Example 3: Flatten keys

```python
flat = {f"{k}.{k2}": v for k, d in {"a": {"x": 1}}.items() for k2, v in d.items()}
print(flat)
```

### Example 4: Practice

Build a nested dictionary of cities by country and print every city.

---

## 8. Common mistakes

### Mistake 1: Chained `[]` on missing keys

`KeyError`.

### Mistake 2: Shallow copying nested data.

### Mistake 3: Very deep nesting

Consider classes or dataclasses.

---

## 9. Edge cases

### 1. `defaultdict(dict)` creates levels automatically.

### 2. `json` turns it into text.

### 3. `None` values can break chains.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionary Access | Safe reads |
| Deep Copy | Copy nested dicts |
| json | Text format |
| defaultdict | Auto-created levels |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build, read and loop nested dictionaries.
- [ ] I can copy and serialise them.
