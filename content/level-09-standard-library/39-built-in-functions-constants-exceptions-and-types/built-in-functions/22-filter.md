---
title: "filter()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`filter(func, iterable)` keeps the items for which `func(item)` is truthy.**

```python
print(list(filter(lambda n: n % 2, range(8))))
print(list(filter(None, [0, 1, "", "a", None])))
```

```text
[1, 3, 5, 7]
[1, 'a']
```

---

## 2. Why does it exist?
It returns a lazy iterator. A list comprehension (`[n for n in xs if n % 2]`) is often clearer.

---

## 6. Parameters and return values
### Parameters and returns
- `func`: function or `None` (keeps truthy items).
- `iterable`: items to test.
- Returns a lazy `filter` iterator.
> 🧠 **Remember:** wrap in `list()` to see the results.

---

## 8. Common mistakes
### Mistake 1: Printing the iterator
You get `<filter object>` instead of the values.

---

## 10. Related concepts
- map()
- all()
- sorted()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
