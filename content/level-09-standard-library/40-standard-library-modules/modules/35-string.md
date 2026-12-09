---
title: "string"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**The `string` module offers text constants (`ascii_letters`, `digits`, `punctuation`) and the `Template` class.**

```python
import string
print(string.ascii_lowercase[:5], string.digits, string.punctuation[:6])
t = string.Template("Hello, $name! You owe $$${amount}.")
print(t.substitute(name="Ada", amount=5))
print(t.safe_substitute(name="Bob"))
print(string.capwords("hello big world"))
```

```text
abcde 0123456789 !"#$%&
Hello, Ada! You owe $5.
Hello, Bob! You owe $${amount}.
Hello Big World
```

---

## 2. Why does it exist?
Great for building character sets (passwords, ciphers). `Template` uses `$name` placeholders and is safe for user-provided templates.

---

## 4. How does it work?
`substitute` raises `KeyError` on a missing key; `safe_substitute` leaves it as is. Prefer f-strings for ordinary formatting.
> 💡 **Tip:** `string.ascii_letters + string.digits` is the standard password alphabet.

---

## 8. Common mistakes
### Mistake 1: Using `str.format` with untrusted templates
It can expose attributes; use `Template`.

---

## 10. Related concepts
- re
- textwrap
- secrets

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
