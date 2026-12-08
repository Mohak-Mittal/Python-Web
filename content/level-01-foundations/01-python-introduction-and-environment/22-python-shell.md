---
title: "Python Shell"
type: python-concept
level: 1
topic: 1
tags: [python-shell]
---

## 1. What is it?

**The Python shell is the window or program where you type Python commands and see the answers immediately.**

"Shell" is a general computer word for a text interface that takes commands. A *Python shell* is the shell for Python code. It is the same idea as the REPL, and people often use the words together.

Examples of Python shells:

- The plain `python` command in a terminal.
- The shell window inside IDLE.
- IPython, an improved shell with extra features.
- The shell panel in Thonny.

### Do not confuse it with the operating-system shell

| Shell | You type | Example |
|---|---|---|
| OS shell (Command Prompt, PowerShell, Bash) | System commands | `cd`, `dir`, `ls` |
| Python shell | Python code | `print("hi")` |

---

## 2. Why does it exist?

Beginners need fast feedback. A shell shows results right after each line, which makes it easier to see what each command does.

It also lets you test ideas before you place them in a bigger file.

---

## 3. When should I use it?

Use the Python shell to:

- Test small pieces of code.
- Learn how built-in functions behave.
- Inspect objects and their methods.
- Do quick maths.

---

## 4. How does it work?

### Starting a Python shell

```text
python          # standard shell
idle            # IDLE shell window
ipython         # enhanced shell (needs installation)
```

### Reading the prompt

```python
>>> x = 10
>>> y = 5
>>> x * y
50
>>> print("Total:", x + y)
Total: 15
```

### Features of a good shell

- **History:** press the Up arrow to repeat earlier commands.
- **Tab completion:** available in many shells.
- **Help:** `help(str)` shows the documentation of the `str` type.

### Shell vs script

| | Shell | Script |
|---|---|---|
| Saved? | No | Yes |
| Good for | Experiments | Real programs |
| Output | Automatic for expressions | Needs `print()` |

---

## 5. Syntax and rules

Rules:

1. Type one statement or block and press Enter.
2. Use `exit()` to leave.
3. Variables you create stay alive until you close the shell.
4. You can import modules just like in a script.

---

## 6. Parameters and return values

Not applicable. The shell is a tool.

---

## 7. My practical examples

### Example 1: Quick maths

```python
>>> 12 ** 2
144
>>> 17 % 5
2
```

### Example 2: Explore a list

```python
>>> fruits = ["apple", "banana"]
>>> fruits.append("cherry")
>>> fruits
['apple', 'banana', 'cherry']
>>> len(fruits)
3
```

### Example 3: Import a module

```python
>>> import math
>>> math.pi
3.141592653589793
```

### Example 4: Practice

In a shell, create a variable with your age, then calculate how old you will be in 10 years.

---

## 8. Common mistakes

### Mistake 1: Typing OS commands in the Python shell

`dir` or `cd` inside `>>>` will not do what you expect.

### Mistake 2: Typing Python in the OS shell

Typing `print("hi")` in Command Prompt gives an error. Start Python first.

### Mistake 3: Expecting saved work

Everything is lost when the shell closes.

---

## 9. Edge cases

### 1. Old variables stay

Re-running a line does not reset other variables.

### 2. Reloading modules

If you edit a module, re-importing in the same shell does not reload it. Use `importlib.reload()`.

### 3. Different shells, different features

IPython and IDLE add features not in the plain shell.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| REPL | The read-eval-print loop |
| Interactive Mode | Running Python line by line |
| IDLE | Built-in shell window |
| IPython | Enhanced Python shell |
| Command Prompt | Windows OS shell |
| Terminal | Window where shells run |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can tell an OS shell from a Python shell.
- [ ] I can start and leave the Python shell.
- [ ] I know when to use a shell versus a script.
