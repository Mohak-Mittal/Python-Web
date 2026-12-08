---
title: "Invariance"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Invariance means `Box[Sub]` and `Box[Base]` are unrelated: only the exact same type argument is accepted.**

```python
class Animal: ...
class Dog(Animal): ...

def add_cat(xs: list[Animal]) -> None:
    xs.append(Animal())

dogs: list[Dog] = [Dog()]
# add_cat(dogs)  # checker error: list is invariant
add_cat(list(dogs))   # copy of a different type works
print(len(dogs))
```

```text
1
```

---

## 2. Why does it exist?
Mutable containers both read and write, so neither direction is safe: a list of dogs that accepted an animal would no longer be a list of dogs.

---

## 4. How does it work?
`list`, `dict` (values), `set` and plain TypeVars are invariant. Fix by taking a read-only abstraction (`Sequence`, `Mapping`) or by copying.
> 💡 **Tip:** invariance is the default for TypeVars; opt in to variance only when it's safe.

---

## 8. Common mistakes
### Mistake 1: Fighting the checker with `cast`
Prefer `Sequence[Animal]` in the parameter.

---

## 10. Related concepts
- Variance
- Covariance
- list[int]

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
