---
title: "textwrap"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`textwrap` wraps, fills, indents and dedents blocks of text.**

```python
import textwrap
s = "Python is a programming language that lets you work quickly."
print(textwrap.fill(s, width=24))
print(textwrap.shorten(s, width=30, placeholder="..."))
print(textwrap.indent("a\nb", "> "))
print(textwrap.dedent("    one\n      two"))
```

```text
Python is a programming
language that lets you
work quickly.
Python is a programming...
> a
> b
one
  two
```

---

## 2. Why does it exist?
Make messages fit a terminal, clean up indented triple-quoted strings, or build quoted replies.

---

## 4. How does it work?
`wrap` returns a list of lines; `fill` returns one string. `dedent` removes common leading whitespace.
> 💡 **Tip:** wrap triple-quoted help text with `textwrap.dedent`.

---

## 8. Common mistakes
### Mistake 1: Forgetting that `wrap` returns a list
Use `fill` for a string.

---

## 10. Related concepts
- string
- re
- difflib

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
