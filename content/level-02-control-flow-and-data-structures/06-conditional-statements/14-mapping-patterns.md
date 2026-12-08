---
title: "Mapping Patterns"
type: python-concept
level: 2
topic: 6
tags: [mapping-patterns]
---

## 1. What is it?

**A mapping pattern matches dictionaries (and other mappings) by their keys and binds their values.**

```python
user = {"name": "Asha", "role": "admin"}
match user:
    case {"role": "admin", "name": n}:
        print("Admin:", n)
```

Output:

```text
Admin: Asha
```

---

## 2. Why does it exist?

JSON-like data is everywhere. A mapping pattern checks for keys and extracts values without many `if "key" in d` tests.

---

## 3. When should I use it?

Use it for API responses, configuration, events and records.

---

## 4. How does it work?

Rules:

1. The subject must be a mapping (like `dict`).
2. All listed keys must exist.
3. Extra keys in the subject are allowed.
4. Values are matched with the given pattern (literal, capture, etc.).
5. Keys must be literals or dotted names.

```python
event = {"type": "click", "x": 10, "y": 20, "extra": 1}
match event:
    case {"type": "click", "x": x, "y": y}:
        print("click at", x, y)
```

Output:

```text
click at 10 20
```

### Capture the rest

```python
match {"a": 1, "b": 2, "c": 3}:
    case {"a": a, **rest}:
        print(a, rest)
```

Output:

```text
1 {'b': 2, 'c': 3}
```

### Nested data

```python
data = {"user": {"id": 7, "tags": ["x", "y"]}}
match data:
    case {"user": {"id": i, "tags": [first, *_]}}:
        print(i, first)
```

---

## 5. Syntax and rules

```text
case {"key": pattern, ...}:
case {"key": value, **rest}:
```

Missing keys mean no match (no `KeyError`).

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Message types

```python
def handle(msg):
    match msg:
        case {"type": "ping"}:
            return "pong"
        case {"type": "echo", "text": t}:
            return t
        case _:
            return "unknown"

print(handle({"type": "echo", "text": "hi"}))
```

### Example 2: Optional keys

```python
match {"name": "Ravi"}:
    case {"name": n, "age": a}:
        print(n, a)
    case {"name": n}:
        print(n, "(age unknown)")
```

### Example 3: Literal values

```python
match {"status": "ok", "code": 200}:
    case {"status": "ok", "code": 200 | 201}:
        print("success")
```

### Example 4: Practice

Match a dict with `"currency"` and `"amount"` keys and print a formatted price.

---

## 8. Common mistakes

### Mistake 1: Expecting an exact key match

Extra keys are allowed.

### Mistake 2: Using variable names as keys

Keys must be literals.

### Mistake 3: Forgetting that a missing key fails the case

No error is raised.

---

## 9. Edge cases

### 1. `**rest` collects the remaining keys.

### 2. Does not call `__getitem__` for missing keys in a loud way.

### 3. Works for any `collections.abc.Mapping`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Dictionaries in Depth | The data type |
| Sequence Patterns | For lists |
| Class Patterns | For objects |
| Capture Patterns | Values are bound |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can match dictionaries by keys.
- [ ] I can use `**rest`.
