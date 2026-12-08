---
title: "Function Parameter Annotations"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**A parameter annotation is `param: type` in a function signature, stating what argument type the function expects.**

```python
def repeat(text: str, n: int = 2, *args: float, **kw: bool) -> str:
    return text * n

print(repeat.__annotations__)
```

```text
{'text': <class 'str'>, 'n': <class 'int'>, 'args': <class 'float'>, 'kw': <class 'bool'>, 'return': <class 'str'>}
```

---

## 2. Why does it exist?
Callers (and their editors) see what to pass, and the checker verifies every call site.

---

## 4. How does it work?
Defaults come after the annotation: `n: int = 2`. For `*args: float` each extra positional is a `float`; for `**kw: bool` each keyword value is a `bool`; the annotation describes elements, not the tuple/dict.
```python
import inspect
def repeat(text: str, n: int = 2, *args: float, **kw: bool) -> str: ...
print(inspect.signature(repeat))
```

```text
(text: str, n: int = 2, *args: float, **kw: bool) -> str
```
> 💡 **Tip:** use `x: int | None = None` when `None` is allowed; a `None` default does not make the type optional automatically.

---

## 8. Common mistakes
### Mistake 1: Annotating `*args` as `tuple`
Write `*args: int`, not `*args: tuple[int, ...]`.

---

## 10. Related concepts
- Return Type Annotations
- Type Annotations
- Optional

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
