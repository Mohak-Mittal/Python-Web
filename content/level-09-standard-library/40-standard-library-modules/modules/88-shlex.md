---
title: "shlex"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`shlex` splits strings into tokens the way a Unix shell does, respecting quotes, and quotes strings safely.**

```python
import shlex
print(shlex.split('git commit -m "first commit" --amend'))
print(shlex.quote("file name; rm -rf /"))
print(shlex.join(["echo", "a b", "c"]))
```

```text
['git', 'commit', '-m', 'first commit', '--amend']
'file name; rm -rf /'
echo 'a b' c
```

---

## 2. Why does it exist?
Use `shlex.split` to turn a command string into a list for `subprocess`, and `shlex.quote` when you must put user text into a shell command.

---

## 4. How does it work?
`shlex.split(s, posix=True)` follows POSIX rules; on Windows, quoting rules differ. It never runs anything, it only tokenises.
> ⚠️ **Watch out:** prefer an argument list with `subprocess`; use `quote` only when a shell is unavoidable.

---

## 8. Common mistakes
### Mistake 1: Splitting commands with `str.split()`
Quoted arguments break apart.

---

## 10. Related concepts
- subprocess
- argparse
- cmd

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
