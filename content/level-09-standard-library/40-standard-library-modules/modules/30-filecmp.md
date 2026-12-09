---
title: "filecmp"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`filecmp` compares files and directories.**

```python
import filecmp, tempfile, os
d = tempfile.mkdtemp()
a, b, c = (os.path.join(d, n) for n in "abc")
for p, t in ((a, "same"), (b, "same"), (c, "diff")):
    open(p, "w").write(t)
print(filecmp.cmp(a, b, shallow=False), filecmp.cmp(a, c, shallow=False))
```

```text
True False
```

---

## 2. Why does it exist?
`cmp` checks whether two files are equal; `dircmp` reports which names are common, different or unique to each side.

---

## 4. How does it work?
`shallow=True` (default) trusts matching size and modification time; use `shallow=False` to compare contents.
> ⚠️ **Watch out:** the default shallow check can say "equal" for different content with the same size and time.

---

## 8. Common mistakes
### Mistake 1: Using the default for important checks
Pass `shallow=False`.

---

## 10. Related concepts
- shutil
- difflib
- os

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
