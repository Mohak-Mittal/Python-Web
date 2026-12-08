---
title: "Annotated"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Annotated[T, meta...]` attaches extra metadata to a type; checkers see only `T`, but libraries can read the metadata.**

```python
from typing import Annotated, get_type_hints

Age = Annotated[int, "years", (0, 150)]
def f(a: Age): ...

print(get_type_hints(f))
print(get_type_hints(f, include_extras=True))
```

```text
{'a': <class 'int'>}
{'a': typing.Annotated[int, 'years', (0, 150)]}
```

---

## 2. Why does it exist?
It lets validation, documentation and framework tools (such as FastAPI or Pydantic) hang rules on types without new syntax.

---

## 4. How does it work?
```python
from typing import Annotated, get_args
A = Annotated[str, "meta"]
print(get_args(A))
print(A.__metadata__)
```

```text
(<class 'str'>, 'meta')
('meta',)
```
The first argument is the real type; the rest is up to the consumer. `get_type_hints` strips it unless `include_extras=True`.

---

## 8. Common mistakes
### Mistake 1: Expecting Python to validate the metadata
Nothing happens automatically; a library must read it.

---

## 10. Related concepts
- Type Aliases
- get_type_hints()
- Required

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
