---
title: "Decorators with Arguments"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**A decorator with arguments is written as a function that takes the settings and returns the real decorator.**

```python
def greet(prefix):
    def deco(fn):
        def w(name):
            return f"{prefix} {fn(name)}"
        return w
    return deco

@greet("Dear")
def person(name): return name.title()

print(person("ada"))
```

```text
Dear Ada
```

---

## 2. Why does it exist?
Behaviour like "retry 3 times" or "require role admin" needs configuration, and plain decorators have nowhere to put it.

---

## 4. How does it work?
`@greet("Dear")` first *calls* `greet("Dear")`, then applies the returned decorator to the function. That is one extra layer compared with a plain decorator.
> 💡 **Tip:** to allow both `@deco` and `@deco(arg)`, make the first parameter optional and check whether it is callable.

---

## 8. Common mistakes
### Mistake 1: Forgetting the extra layer
Using the settings function directly as a decorator passes the function as the setting.

---

## 10. Related concepts
- Decorator Factories
- Parameterized Decorators
- Nested Decorators

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
