---
title: "difflib"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`difflib` compares sequences and text: similarity ratios, diffs and close matches.**

```python
import difflib
print(round(difflib.SequenceMatcher(None, "kitten", "sitting").ratio(), 3))
print(difflib.get_close_matches("appel", ["apple", "ample", "grape"]))
for line in difflib.unified_diff(["a", "b"], ["a", "c"], lineterm=""):
    print(line)
```

```text
0.615
['apple', 'grape', 'ample']
--- 
+++ 
@@ -1,2 +1,2 @@
 a
-b
+c
```

---

## 2. Why does it exist?
Power "did you mean?" suggestions, fuzzy matching and showing changes between two versions of a text.

---

## 4. How does it work?
`ratio()` returns 0 to 1. `unified_diff` produces patch-style output; `HtmlDiff` makes side-by-side tables.
> 🧠 **Remember:** `get_close_matches` is a free typo-corrector.

---

## 8. Common mistakes
### Mistake 1: Using ratio as exact equality
Compare with `==` for exactness.

---

## 10. Related concepts
- filecmp
- textwrap
- re

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
