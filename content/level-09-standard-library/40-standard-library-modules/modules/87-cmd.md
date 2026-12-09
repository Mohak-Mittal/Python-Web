---
title: "cmd"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`cmd` helps build simple interactive command shells: define `do_*` methods and get a prompt, help and history.**

```python
import cmd, io
class Shell(cmd.Cmd):
    prompt = "(app) "
    def do_greet(self, arg):
        "greet NAME: say hello"
        self.stdout.write("Hello, " + (arg or "world") + "\n")
    def do_quit(self, arg):
        "quit: leave"
        return True

sh = Shell(stdin=io.StringIO("greet Ada\nquit\n"), stdout=io.StringIO())
sh.use_rawinput = False
sh.cmdloop()
print(sh.stdout.getvalue().replace("(app) ", "").strip().splitlines()[0])
```

```text
Hello, Ada
```

---

## 2. Why does it exist?
Each `do_name` becomes a command, the docstring becomes its `help` text, and returning `True` ends the loop. Handy for admin tools and games.

---

## 4. How does it work?
`complete_name` methods add tab-completion, `precmd`/`postcmd` hook before and after each command, and `default` handles unknown commands.
> 💡 **Tip:** for full-featured tools consider `argparse` sub-commands or the `click` library.

---

## 8. Common mistakes
### Mistake 1: Forgetting to return `True` from the quit command
The loop never ends.

---

## 10. Related concepts
- readline
- argparse
- shlex

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
