---
title: "Running Python Scripts"
type: python-concept
level: 1
topic: 1
tags: [running-python-scripts]
---

## 1. What is it?

**A Python script is a text file containing Python code that you can run from start to finish.**

Script files usually end with `.py`. Unlike the REPL, a script is saved, so you can run it again and again.

Example file `hello.py`:

```python
print("Hello from a script!")
```

---

## 2. Why does it exist?

Real programs have many lines. You need to:

- Save your work.
- Edit and improve it.
- Share it with other people.
- Run it whenever you like.

Scripts make this possible.

---

## 3. When should I use it?

Use scripts for:

- Anything longer than a few lines.
- Automation (renaming files, processing data).
- Programs you plan to run more than once.
- Projects you want to keep in a folder or on GitHub.

---

## 4. How does it work?

### Step by step

1. Open a text editor or IDE.
2. Type your code.
3. Save as `something.py`.
4. Open a terminal in that folder.
5. Run `python something.py`.

```text
$ python hello.py
Hello from a script!
```

### Ways to run a script

| Way | Example |
|---|---|
| Terminal | `python hello.py` |
| IDE run button | Click **Run** |
| Double-click (Windows) | May open and close quickly |
| Shebang (macOS/Linux) | `./hello.py` after making it executable |

### The shebang line

```python
#!/usr/bin/env python3
print("Run me directly")
```

On macOS/Linux, `chmod +x hello.py` then `./hello.py`.

---

## 5. Syntax and rules

Rules:

1. Code runs from the top, line by line.
2. Output only appears if you call `print()` (or write to a file).
3. Use `if __name__ == "__main__":` to mark code that should run only when the file is executed directly.

```python
def main():
    print("Program started")

if __name__ == "__main__":
    main()
```

---

## 6. Parameters and return values

Scripts can receive **command-line arguments** through `sys.argv`.

```python
import sys

print(sys.argv)
```

Running `python show.py a b` prints `['show.py', 'a', 'b']`.

---

## 7. My practical examples

### Example 1: Greeting script

```python
name = input("Your name: ")
print("Hello,", name)
```

### Example 2: Script with a function

```python
def square(n):
    return n * n

if __name__ == "__main__":
    print(square(9))
```

Output:

```text
81
```

### Example 3: Use arguments

```python
import sys

if len(sys.argv) > 1:
    print("Hello,", sys.argv[1])
else:
    print("Please give a name")
```

### Example 4: Practice

Create a script `todo.py` that prints three tasks using a list and a loop.

---

## 8. Common mistakes

### Mistake 1: Naming a script like a module you import

A file called `random.py` will hide Python's real `random` module.

### Mistake 2: Saving as `.txt`

Python can still run it, but editors will not highlight it correctly. Use `.py`.

### Mistake 3: Running from the wrong folder

`python hello.py` fails if the terminal is not in the folder with `hello.py`.

### Mistake 4: Expecting results to show without print

Unlike the REPL, scripts do not print expression values automatically.

---

## 9. Edge cases

### 1. Spaces in file paths

Wrap paths in quotes in the terminal.

### 2. Windows window closing quickly

Double-clicking runs and closes. Run from a terminal to see the output.

### 3. Import side effects

Everything at the top level of a script runs when the file is imported.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Module | A `.py` file used by other code |
| __main__ | The name of the running script |
| sys.argv | Command-line arguments |
| Shebang | First line that says which interpreter to use |
| Interpreter | Runs the script |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and run a `.py` file.
- [ ] I can pass an argument to a script.
- [ ] I can use `if __name__ == "__main__"`.
