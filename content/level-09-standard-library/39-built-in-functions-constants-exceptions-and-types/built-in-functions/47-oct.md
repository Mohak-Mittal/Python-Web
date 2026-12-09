---
title: "oct()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`oct(n)` converts an integer to an octal string starting with `0o`.**

```python
print(oct(8), oct(64), oct(-9))
print(int("17", 8), format(8, "o"))
```

```text
0o10 0o100 -0o11
15 10
```

---

## 2. Why does it exist?
Octal shows up in Unix file permissions: `0o755`.

---

## 6. Parameters and return values
### Parameters and returns
- `n`: an int.
- Returns a string like `'0o10'`.
> 💡 **Tip:** `os.chmod(path, 0o644)` uses octal literals.

---

## 8. Common mistakes
### Mistake 1: Writing `0755`
It's a `SyntaxError` in Python 3; write `0o755`.

---

## 10. Related concepts
- bin()
- hex()
- int()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
