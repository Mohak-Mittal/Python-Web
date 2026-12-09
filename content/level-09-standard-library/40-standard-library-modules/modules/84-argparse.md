---
title: "argparse"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`argparse` builds command-line interfaces: it parses arguments, validates them and generates `--help`.**

```python
import argparse
p = argparse.ArgumentParser(prog="greet", description="Say hello")
p.add_argument("name")
p.add_argument("-n", "--times", type=int, default=1, help="repeat count")
p.add_argument("--shout", action="store_true")
args = p.parse_args(["Ada", "-n", "2", "--shout"])
print(args.name, args.times, args.shout)
print(p.format_usage().strip())
```

```text
Ada 2 True
usage: greet [-h] [-n TIMES] [--shout] name
```

---

## 2. Why does it exist?
Write it once and get validation, type conversion, defaults, and a `--help` page. Use `parse_args()` with no arguments to read the real command line.

---

## 4. How does it work?
Features: positional and optional arguments, `choices`, `nargs`, sub-commands (`add_subparsers`), mutually exclusive groups. Errors exit with code 2 and a message.
> 💡 **Tip:** `parse_args([...])` with a list is great for testing.

---

## 8. Common mistakes
### Mistake 1: Parsing `sys.argv` by hand
Use `argparse` so help and errors come free.

---

## 10. Related concepts
- sys
- getpass
- cmd

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
