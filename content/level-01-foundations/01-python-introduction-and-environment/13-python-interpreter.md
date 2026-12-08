---
title: "Python Interpreter"
type: python-concept
level: 1
topic: 1
tags: [python-interpreter]
---

## 1. What is it?

**The Python interpreter is the program that reads your Python code and runs it.**

When you type `python` in a terminal, you start the interpreter. It can run in two ways:

1. **Script mode:** run a whole file: `python hello.py`
2. **Interactive mode:** type code line by line and see results immediately.

Think of it as a translator standing between you and the computer. You speak Python, the interpreter makes the computer act.

---

## 2. Why does it exist?

Computers only understand machine instructions made of 0s and 1s. Humans cannot write programs comfortably that way.

The interpreter allows you to:

- Write friendly code.
- Test ideas instantly.
- Get helpful error messages that point to the line with the problem.

---

## 3. When should I use it?

You use the interpreter every time you run Python:

- Starting the REPL to test a quick idea.
- Running a script: `python app.py`.
- Running a module: `python -m venv env`.
- Running one-line commands: `python -c "print(2 + 2)"`.

---

## 4. How does it work?

Inside the interpreter (CPython) the steps are:

```text
Source code
    |
    v
Tokenizer / Parser   (checks the grammar)
    |
    v
Compiler             (creates bytecode)
    |
    v
Python Virtual Machine   (executes bytecode)
    |
    v
Result
```

### Seeing it in action

```text
$ python
>>> 3 + 4
7
>>> name = "Asha"
>>> name.upper()
'ASHA'
```

`>>>` is the prompt where you type code.

### Useful command-line options

| Command | Meaning |
|---|---|
| `python file.py` | Run a file |
| `python -c "code"` | Run a short piece of code |
| `python -m module` | Run a module |
| `python -i file.py` | Run a file, then stay in interactive mode |
| `python --version` | Show version |

---

## 5. Syntax and rules

Basic forms:

```text
python                    # start interactive mode
python script.py          # run a script
python -c "print('hi')"   # one-line code
python -m http.server     # run a module as a program
```

Rules:

1. Use the right name for your system: `python`, `python3` or `py`.
2. Leave interactive mode with `exit()` or `Ctrl + D` (macOS/Linux) / `Ctrl + Z` then Enter (Windows).
3. The interpreter stops at the first uncaught error.

---

## 6. Parameters and return values

Not applicable. The interpreter is a program. But the program returns an **exit code**:

- `0` means success.
- A non-zero number means an error.

```python
import sys
sys.exit(0)    # tells the system "all good"
```

---

## 7. My practical examples

### Example 1: One-line command

```text
python -c "print(5 * 5)"
```

Output:

```text
25
```

### Example 2: Which interpreter is running?

```python
import sys

print(sys.executable)
```

### Example 3: Run a file then stay inside

Create `demo.py`:

```python
x = 10
y = 20
print(x + y)
```

Run:

```text
python -i demo.py
```

Then type `x * y` and you will get `200`.

### Example 4: Practice

Open the interpreter and try five calculations, one string operation and one `len()` call.

---

## 8. Common mistakes

### Mistake 1: Typing `python` inside the Python prompt

Once you see `>>>`, you are already in Python. Exit first.

### Mistake 2: Running the wrong Python

If many versions are installed, `python` may not be the one you expect. Check `sys.executable`.

### Mistake 3: Thinking the interpreter checks all the logic

It only checks grammar before running. Logic bugs appear while running.

### Mistake 4: Forgetting that code stops at the first error

Lines after an uncaught error will not run.

---

## 9. Edge cases

### 1. Syntax errors stop the whole file before running

The file is compiled first, so a syntax error anywhere prevents the start.

### 2. Interactive mode prints values automatically

`5 + 5` shows `10` in the REPL but shows nothing in a script unless you `print` it.

### 3. Startup files

You can set `PYTHONSTARTUP` to run commands each time interactive mode starts.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| CPython | The most common interpreter |
| REPL | Read-Eval-Print Loop, interactive mode |
| Bytecode | Compiled instructions |
| PVM | Python Virtual Machine |
| Script | A file of Python code |
| sys.executable | Path of the running interpreter |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can start and exit the interpreter.
- [ ] I can run a script and a one-line command.
- [ ] I know how to find which interpreter is running.
