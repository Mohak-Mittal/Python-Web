---
title: "inspect"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`inspect` examines live objects: function signatures, source code, classes and the call stack.**

```python
import inspect
def greet(name: str, times: int = 1, *, loud=False): "Say hi."
sig = inspect.signature(greet)
print(sig, list(sig.parameters))
print(sig.parameters["times"].default, inspect.getdoc(greet))
print(inspect.isfunction(greet), inspect.iscoroutinefunction(greet), inspect.ismethod(greet))
print(inspect.getsource(greet).splitlines()[0])
```

```text
(name: str, times: int = 1, *, loud=False) ['name', 'times', 'loud']
1 Say hi.
True False False
def greet(name: str, times: int = 1, *, loud=False): "Say hi."
```

---

## 2. Why does it exist?
Frameworks use it to read signatures and decide how to call your functions (for example, dependency injection).

---

## 4. How does it work?
`inspect.stack()` and `currentframe()` inspect the call stack; `getmembers(obj)` lists attributes. `getsource` needs the source file to exist.
> 💡 **Tip:** `inspect.signature` beats reading `__code__` by hand.

---

## 8. Common mistakes
### Mistake 1: Using `getsource` in the interactive prompt
There may be no source file.

---

## 10. Related concepts
- dis
- ast
- type()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
