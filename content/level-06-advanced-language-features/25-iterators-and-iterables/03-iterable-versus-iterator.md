---
title: "Iterable versus Iterator"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**An iterable can be looped over many times; an iterator is the single-use cursor that does one loop.**

```python
nums = [1, 2, 3]
it = iter(nums)
print(list(it), list(it))
print(list(nums), list(nums))
```

```text
[1, 2, 3] []
[1, 2, 3] [1, 2, 3]
```

---

## 2. Why does it exist?
Mixing them up is the classic reason a loop works once and then "mysteriously" yields nothing. Knowing which one you hold tells you whether it can be replayed.

---

## 4. How does it work?
| | Iterable | Iterator |
|---|---|---|
| Has `__iter__` | yes | yes (returns self) |
| Has `__next__` | no | yes |
| Reusable | yes, makes new iterators | no, exhausted after one pass |
| Examples | list, str, dict, range | `iter(x)`, generators, file objects |

```python
nums = [1, 2]
print(iter(nums) is iter(nums))
gen = (n for n in nums)
print(iter(gen) is gen)
```

```text
False
True
```
> 🧠 **Remember:** `iter(iterator)` returns the same iterator. `iter(iterable)` returns a new one.

---

## 8. Common mistakes
### Mistake 1: Looping a generator twice
The second loop is empty. Recreate the generator or store results in a list.

---

## 10. Related concepts
- Iterator Exhaustion
- Re-Iterable Objects
- Generator Objects

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
