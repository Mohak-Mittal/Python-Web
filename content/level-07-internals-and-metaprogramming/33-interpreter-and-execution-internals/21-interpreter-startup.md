---
title: "Interpreter Startup"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**Interpreter startup initializes the runtime, builtins, `sys`, the import system and `site`, then runs your script or REPL.**

```python
import sys
print("site" in sys.modules)
print("builtins" in sys.modules)
print(sys.flags.optimize)
```

```text
True
True
0
```

---

## 2. Why does it exist?
Startup cost matters for short scripts and command-line tools.

---

## 4. How does it work?
Roughly: read config and environment, set up `sys.path`, import `site` (adds site-packages), run `sitecustomize` if present, then execute the `__main__` module. Flags `-S` skips `site`, `-I` isolates from user settings, and `-X importtime` reports slow imports.
```bash
python -X importtime -c "import json"
python -I script.py
```

---

## 8. Common mistakes
### Mistake 1: Naming your file like a stdlib module
A local `random.py` shadows the real one because the script's directory is first on `sys.path`.

---

## 10. Related concepts
- Interpreter Shutdown
- Runtime
- Import and Execution Process

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
