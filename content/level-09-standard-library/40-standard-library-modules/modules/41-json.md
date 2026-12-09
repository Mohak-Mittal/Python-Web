---
title: "json"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`json` converts Python data to JSON text and back.**

```python
import json
data = {"name": "Ada", "langs": ["py", "c"], "active": True, "x": None}
text = json.dumps(data, indent=2, sort_keys=True)
print(text)
back = json.loads(text)
print(back == data, json.loads("[1, 2.5, \"a\", null, true]"))
```

```text
{
  "active": true,
  "langs": [
    "py",
    "c"
  ],
  "name": "Ada",
  "x": null
}
True [1, 2.5, 'a', None, True]
```

---

## 2. Why does it exist?
`dumps`/`loads` work with strings; `dump`/`load` with files. JSON supports only strings, numbers, booleans, null, lists and objects.

---

## 4. How does it work?
Python tuples become lists, and dict keys become strings. Pass `default=` to serialise other types and `ensure_ascii=False` to keep non-English text readable. Bad input raises `json.JSONDecodeError`.
> ⚠️ **Watch out:** `datetime`, `set` and custom classes aren't serialisable without a `default` function.

---

## 8. Common mistakes
### Mistake 1: Using single quotes
`json.loads("{'a': 1}")` fails; JSON needs double quotes.

---

## 10. Related concepts
- csv
- pickle
- Python and Databases

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
