---
title: "Multiple Decorators"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**Stacking decorators applies them bottom to top, so the decorator closest to the function wraps it first.**

```python
def bold(fn):
    return lambda: f"<b>{fn()}</b>"
def italic(fn):
    return lambda: f"<i>{fn()}</i>"

@bold
@italic
def text(): return "hi"

print(text())
```

```text
<b><i>hi</i></b>
```

---

## 2. Why does it exist?
You can combine independent behaviours such as logging and caching by stacking them.

---

## 4. How does it work?
`@A @B def f` equals `f = A(B(f))`. Decoration order is bottom-up; at call time `A`'s wrapper runs first, then `B`'s.

```python
def tag(name):
    def deco(fn):
        def w():
            print("enter", name)
            r = fn()
            print("exit", name)
            return r
        return w
    return deco

@tag("outer")
@tag("inner")
def f(): print("body")

f()
```

```text
enter outer
enter inner
body
exit inner
exit outer
```

---

## 8. Common mistakes
### Mistake 1: Getting the order wrong
`@cache` above `@login_required` caches results even for unauthorised users.

---

## 10. Related concepts
- Function Decorators
- Nested Decorators
- `functools.wraps()`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
