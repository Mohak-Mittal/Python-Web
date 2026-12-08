---
title: "Python REPL"
type: python-concept
level: 1
topic: 1
tags: [python-repl]
---

## 1. What is it?

**The Python REPL is an interactive place where you type Python code and instantly see the result.**

REPL stands for:

- **R**ead – it reads what you type
- **E**val – it evaluates (runs) it
- **P**rint – it prints the result
- **L**oop – it goes back and waits for more

Start it by typing `python` in a terminal. You will see a prompt like `>>>`.

---

## 2. Why does it exist?

Writing a full file just to test one line is slow. The REPL lets you:

- Try an idea in seconds.
- Learn how a function works.
- Check small bugs.
- Use Python as a calculator.

---

## 3. When should I use it?

Use the REPL to:

- Test a snippet before adding it to a file.
- Explore a new library with `dir()` and `help()`.
- Do quick calculations.
- Learn Python step by step.

Do **not** use it for long programs, because your work is lost when you close it.

---

## 4. How does it work?

```text
$ python
Python 3.12.4 (...) on linux
Type "help", "copyright", "credits" or "license" for more information.
>>> 2 + 3
5
>>> text = "python"
>>> text.title()
'Python'
>>> len(text)
6
```

### The special variable `_`

In the REPL, the last result is stored in `_`:

```python
>>> 10 * 3
30
>>> _ + 5
35
```

### Multi-line code

When you start a block, the prompt changes to `...`:

```python
>>> for i in range(3):
...     print(i)
...
0
1
2
```

Press Enter on an empty line to finish the block.

---

## 5. Syntax and rules

Rules:

1. `>>>` means "ready for a new statement."
2. `...` means "I am waiting for the rest of this block."
3. A value typed alone is shown automatically (its `repr()`).
4. Exit with `exit()`, `quit()` or the keyboard shortcut.

---

## 6. Parameters and return values

Not applicable. Helpful built-in tools inside the REPL are `help(obj)` (shows documentation) and `dir(obj)` (lists names).

---

## 7. My practical examples

### Example 1: Calculator

```python
>>> 15 * 4
60
>>> 100 / 8
12.5
>>> 7 // 2
3
```

### Example 2: Explore a string

```python
>>> s = "hello"
>>> dir(s)[-3:]
['translate', 'upper', 'zfill']
```

(Your exact list may differ slightly depending on the Python version.)

### Example 3: Get help

```python
>>> help(len)
```

Press `q` to leave the help page.

### Example 4: Practice

Use the REPL to find the length of your name, make it uppercase, and reverse it with `name[::-1]`.

---

## 8. Common mistakes

### Mistake 1: Pasting `>>>` characters into a file

Remove the `>>>` and `...` prompts when copying examples into a script.

### Mistake 2: Losing work

Nothing typed in the REPL is saved. Copy useful code to a file.

### Mistake 3: Forgetting parentheses with exit

In many versions typing only `exit` shows a hint. Use `exit()`.

---

## 9. Edge cases

### 1. Output looks different from `print`

The REPL shows `repr()`, so strings have quotes: `'hi'`. `print("hi")` shows `hi`.

### 2. `None` is not shown

If an expression returns `None`, the REPL prints nothing.

### 3. Newer versions have a nicer REPL

Recent Python versions add features like colour and better multi-line editing.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Interactive Mode | Running Python line by line |
| IDLE | Python's built-in simple editor with a shell |
| IPython | An enhanced interactive shell |
| help() | Shows documentation |
| dir() | Lists names in an object |
| Prompt | The `>>>` symbol |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can start the REPL and run commands.
- [ ] I can write a multi-line block in the REPL.
- [ ] I can use `help()` and `dir()`.
