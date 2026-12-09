---
title: "readline"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`readline` adds line editing, history and tab-completion to `input()` on Unix-like systems.**

```python
import readline

readline.parse_and_bind("tab: complete")
words = ["start", "stop", "status"]
def complete(text, state):
    matches = [w for w in words if w.startswith(text)]
    return matches[state] if state < len(matches) else None
readline.set_completer(complete)
cmd = input("> ")      # press Tab to complete
```

---

## 2. Why does it exist?
Importing it is enough to give `input()` arrow-key history on Linux and macOS. It powers the interactive Python prompt's history.

---

## 4. How does it work?
Not available on standard Windows builds (the `pyreadline3` package substitutes). Save history with `readline.write_history_file`.
> 💡 **Tip:** `cmd.Cmd` uses `readline` automatically for command shells.

---

## 8. Common mistakes
### Mistake 1: Assuming it exists everywhere
Wrap the import in `try/except ImportError`.

---

## 10. Related concepts
- cmd
- input()
- sys

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
