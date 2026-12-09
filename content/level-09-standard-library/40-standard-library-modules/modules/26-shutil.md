---
title: "shutil"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`shutil` performs high-level file operations: copying, moving, deleting trees and creating archives.**

```python
import shutil, tempfile, os
base = tempfile.mkdtemp()
src = os.path.join(base, "a.txt")
open(src, "w").write("hi")
dst = os.path.join(base, "b.txt")
shutil.copy(src, dst)
print(sorted(os.listdir(base)))
shutil.make_archive(os.path.join(base, "bundle"), "zip", base)
print("bundle.zip" in os.listdir(base), shutil.disk_usage(base).total > 0)
shutil.rmtree(base)
print(os.path.exists(base))
```

```text
['a.txt', 'b.txt']
True True
False
```

---

## 2. Why does it exist?
`copy`, `copy2` (keeps metadata), `copytree`, `move`, `rmtree`, `make_archive`, `which`, `disk_usage`.

---

## 4. How does it work?
`shutil.which("python")` finds an executable on the PATH. `copytree(dirs_exist_ok=True)` merges folders (3.8+).
> ⚠️ **Watch out:** `rmtree` can't be undone.

---

## 8. Common mistakes
### Mistake 1: Copying with `os.system("cp ...")`
It breaks on Windows; use `shutil`.

---

## 10. Related concepts
- pathlib
- os
- tempfile

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
