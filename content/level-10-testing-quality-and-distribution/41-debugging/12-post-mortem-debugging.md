---
title: "Post-Mortem Debugging"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**Post-mortem debugging opens the debugger on the frame where an exception happened, after the crash.**

```python
import pdb, sys

def main():
    data = {"a": 1}
    return data["missing"]       # KeyError

try:
    main()
except Exception:
    pdb.post_mortem(sys.exc_info()[2])    # inspect the dead frame
```
```bash
python -m pdb -c continue script.py     # enters pdb automatically on crash
```

---

## 2. Why does it exist?
You can then look at all variables at the moment of failure without having set a breakpoint in advance.

---

## 4. How does it work?
In the REPL after an error, run `import pdb; pdb.pm()`. `sys.excepthook` can launch it for any uncaught exception.
> 💡 **Tip:** great for rare crashes you can't easily reproduce.

---

## 8. Common mistakes
### Mistake 1: Adding prints and rerunning a 10-minute job
Post-mortem would show the state immediately.

---

## 10. Related concepts
- pdb
- traceback
- Stack Inspection

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
