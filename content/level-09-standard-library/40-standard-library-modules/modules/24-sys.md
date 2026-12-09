---
title: "sys"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`sys` exposes the interpreter: command-line arguments, module search path, version and standard streams.**

```python
import sys
print(sys.version_info >= (3, 8), isinstance(sys.argv, list), sys.maxsize > 2**31)
print(sys.platform in ("linux", "darwin", "win32", "emscripten"), "os" in sys.modules)
sys.stdout.write("written via stdout\n")
```

```text
True True True
True True
written via stdout
```

---

## 2. Why does it exist?
Use `sys.argv` for script arguments, `sys.exit(code)` to quit, `sys.path` for imports, `sys.stdin/stdout/stderr` for streams.

---

## 4. How does it work?
`sys.getsizeof`, `sys.getrecursionlimit`, `sys.modules` and `sys.exc_info()` help with introspection. `sys.exit("msg")` prints to stderr and exits with 1.
> 💡 **Tip:** use `argparse` for anything beyond a couple of arguments.

---

## 8. Common mistakes
### Mistake 1: Editing `sys.path` for ordinary projects
Use packages and virtual environments.

---

## 10. Related concepts
- os
- argparse
- platform

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
