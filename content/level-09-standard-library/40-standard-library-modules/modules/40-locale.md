---
title: "locale"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`locale` formats numbers, currency and dates according to the user's regional conventions.**

```python
import locale
print(locale.getlocale()[0] is None or isinstance(locale.getlocale()[0], str))
print(locale.format_string("%d", 1234567, grouping=True))
print(locale.localeconv()["decimal_point"])
```

```text
True
1234567
.
```

---

## 2. Why does it exist?
Different regions write `1,234.56` or `1.234,56`. `locale` follows the system's choice after `locale.setlocale(locale.LC_ALL, "")`.

---

## 4. How does it work?
Locale names are system-dependent (`en_US.UTF-8`, `de_DE`), and setting one for the whole process isn't thread-safe. For serious i18n use `Babel` or `gettext`.
> ⚠️ **Watch out:** `setlocale` fails if the locale isn't installed.

---

## 8. Common mistakes
### Mistake 1: Calling `setlocale` in library code
It changes global state; leave that to the application.

---

## 10. Related concepts
- string
- datetime
- format()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
