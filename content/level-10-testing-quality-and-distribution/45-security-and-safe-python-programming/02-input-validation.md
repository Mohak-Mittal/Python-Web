---
title: "Input Validation"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Input validation checks that data has the right type, range and shape before the program uses it.**

```python
import re

def parse_age(text):
    if not re.fullmatch(r"\d{1,3}", text):
        raise ValueError("age must be 1-3 digits")
    age = int(text)
    if not 0 <= age <= 150:
        raise ValueError("age out of range")
    return age

print(parse_age("42"))
for bad in ("-1", "abc", "9999", "4 2"):
    try:
        parse_age(bad)
    except ValueError as e:
        print(repr(bad), "->", e)
```

```text
42
'-1' -> age must be 1-3 digits
'abc' -> age must be 1-3 digits
'9999' -> age must be 1-3 digits
'4 2' -> age must be 1-3 digits
```

---

## 2. Why does it exist?
Prefer **allow-lists** (accept only known-good patterns) to deny-lists. Validate on the server even if the browser already checked.

---

## 4. How does it work?
Check type, length, range, format and business rules. Libraries like `pydantic` or `marshmallow` validate structured data for you.
> 💡 **Tip:** use `re.fullmatch`, not `re.match`, so extra text is rejected.

---

## 8. Common mistakes
### Mistake 1: Validating only in the UI
Anyone can bypass the form and call the API directly.

---

## 10. Related concepts
- Input Sanitization
- Secure Coding
- SQL Injection

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
