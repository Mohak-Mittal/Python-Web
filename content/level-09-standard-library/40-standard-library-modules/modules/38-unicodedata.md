---
title: "unicodedata"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`unicodedata` looks up properties of Unicode characters and normalises text.**

```python
import unicodedata as ud
print(ud.name("é"), ud.category("A"), ud.numeric("½"))
a, b = "café", "café"
print(a == b, ud.normalize("NFC", b) == a, len(a), len(b))
print("".join(c for c in ud.normalize("NFD", "naïve") if not ud.combining(c)))
```

```text
LATIN SMALL LETTER E WITH ACUTE Lu 0.5
False True 4 5
naive
```

---

## 2. Why does it exist?
The same visible text can be stored in different ways (precomposed vs combining). Normalising (`NFC`/`NFD`) makes comparisons and searches reliable.

---

## 4. How does it work?
Strip accents by decomposing with `NFD` and removing combining characters. `casefold()` is better than `lower()` for case-insensitive matching.
> ⚠️ **Watch out:** two strings that look identical can compare unequal without normalisation.

---

## 8. Common mistakes
### Mistake 1: Comparing user text without normalising
`"é"` may be one or two code points.

---

## 10. Related concepts
- codecs
- str()
- ord()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
