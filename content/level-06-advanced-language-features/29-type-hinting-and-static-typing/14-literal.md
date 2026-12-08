---
title: "Literal"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Literal[...]` restricts a value to specific exact constants, such as `Literal["r", "w"]`.**

```python
from typing import Literal, get_args

Mode = Literal["r", "w"]

def open_it(mode: Mode) -> str:
    return "mode " + mode

print(open_it("r"))
print(get_args(Mode))
```

```text
mode r
('r', 'w')
```

---

## 2. Why does it exist?
It models "one of these strings/numbers/enums/bools" without a full enum, ideal for flags and options.

---

## 4. How does it work?
Allowed values: ints, strs, bytes, bools, enum members and `None`. A checker rejects `open_it("x")`; the runtime does not.
```python
from typing import Literal
def f(m: Literal["a", "b"]): return m
print(f("zzz"))  # runs; a checker would complain
```

```text
zzz
```
> 🧠 **Remember:** Literals are checked statically only.

---

## 8. Common mistakes
### Mistake 1: Passing a plain `str` variable
`m: str` is not `Literal["r"]` for a checker; use a constant or annotate the variable.

---

## 10. Related concepts
- Final
- Enum
- Union

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
