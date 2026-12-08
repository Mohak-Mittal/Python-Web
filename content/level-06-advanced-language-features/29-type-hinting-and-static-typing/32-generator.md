---
title: "Generator"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`Generator[Yield, Send, Return]` hints a generator function's yielded, sent and returned types.**

```python
from collections.abc import Generator

def acc() -> Generator[int, int, str]:
    total = 0
    while total < 3:
        got = yield total
        total += got
    return "done"

g = acc()
print(next(g))
try:
    g.send(5)
except StopIteration as e:
    print(e.value)
```

```text
0
done
```

---

## 2. Why does it exist?
Most generators only yield, so `Iterator[T]` or `Generator[T, None, None]` is enough; the full form describes coroutine-style ones.

---

## 4. How does it work?
Python 3.13 gives the last two parameters defaults, so `Generator[int]` works there; in 3.12 write all three. Async versions: `AsyncGenerator[Yield, Send]`.
> 💡 **Tip:** for plain yielding functions choose `Iterator[T]` to keep it short.

---

## 8. Common mistakes
### Mistake 1: Annotating the yield type as the return type
`def f() -> int: yield 1` is wrong; use `Iterator[int]`.

---

## 10. Related concepts
- Iterator
- Iterable
- Callable

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
