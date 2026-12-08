---
title: "Type Annotations"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Type annotations are the `: type` and `-> type` syntax that attaches expressions to variables, parameters and return values.**

```python
count: int = 3
def f(a: str, b: list[int] = []) -> bool:
    return True

print(f.__annotations__)
print(__annotations__)
```

```text
{'a': <class 'str'>, 'b': list[int], 'return': <class 'bool'>}
{'count': <class 'int'>}
```

---

## 2. Why does it exist?
They are the syntax carrier for type hints, but the language lets any expression be an annotation (other tools use them too).

---

## 4. How does it work?
Annotations are evaluated when the definition runs (unless postponed) and stored: functions in `__annotations__`, module and class variables in the module/class `__annotations__`. Python never checks them.
```python
x: "not even a type" = 5
print(x)
```

```text
5
```
> ⚠️ **Watch out:** an annotation without value (`y: int`) does not create the variable.

---

## 8. Common mistakes
### Mistake 1: Assuming annotations validate values
`n: int = "text"` runs without error.

---

## 10. Related concepts
- Variable Annotations
- Function Parameter Annotations
- Annotation Evaluation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
