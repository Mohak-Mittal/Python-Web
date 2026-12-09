---
title: "marshal"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`marshal` is the internal serialiser Python uses for `.pyc` bytecode files.**

```python
import marshal
data = {"a": [1, 2.5, "x"], "b": (True, None)}
blob = marshal.dumps(data)
print(marshal.loads(blob) == data)
code = compile("print('from code object')", "<m>", "exec")
exec(marshal.loads(marshal.dumps(code)))
```

```text
True
from code object
```

---

## 2. Why does it exist?
It supports only basic types and code objects, and its format may change between Python versions. It is not meant for general storage.

---

## 4. How does it work?
Use `json` for data you exchange and `pickle` for Python objects. Never load `marshal` data from untrusted sources.
> ⚠️ **Watch out:** the format is version-specific.

---

## 8. Common mistakes
### Mistake 1: Using it as a data format
Choose `json` or `pickle` instead.

---

## 10. Related concepts
- pickle
- Bytecode
- json

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
