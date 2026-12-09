---
title: "Built-in Constants"
type: python-concept
level: 9
topic: 39
tags: []
---

## 1. What is it?
**Built-in constants are a few always-available names: `True`, `False`, `None`, `Ellipsis` (`...`), `NotImplemented` and `__debug__`.**

```python
print(True, False, None)
print(... is Ellipsis, __debug__)
print(NotImplemented)
```

```text
True False None
True True
NotImplemented
```

---

## 2. Why does it exist?
They are constants you can't reassign (`True = 0` is a `SyntaxError`). `None` means "no value", `...` is a placeholder used in slicing and type hints, and `NotImplemented` tells Python "try the other operand".

---

## 4. How does it work?
`__debug__` is `True` unless Python runs with `-O`. `site` also adds `quit`, `exit`, `copyright` and `license` for the interactive prompt only.
> 💡 **Tip:** compare with `is None`, never `== None`.

---

## 8. Common mistakes
### Mistake 1: Raising `NotImplemented`
Return it from a special method; raise `NotImplementedError` instead.

---

## 10. Related concepts
- None
- Built-in Exceptions
- Built-in Types

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
