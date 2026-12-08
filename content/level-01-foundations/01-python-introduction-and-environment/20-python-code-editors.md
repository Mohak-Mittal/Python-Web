---
title: "Python Code Editors"
type: python-concept
level: 1
topic: 1
tags: [python-code-editors]
---

## 1. What is it?

**A code editor is a lightweight program for writing and editing code text.**

A code editor is simpler than an IDE. It usually offers:

- Syntax highlighting.
- Basic auto-complete.
- Fast opening and editing of files.
- Plugins you can add if you need more.

### Popular editors

| Editor | Notes |
|---|---|
| Visual Studio Code | Free, very popular, many extensions |
| Sublime Text | Fast and minimal |
| Notepad++ | Simple, Windows only |
| Vim / Neovim | Keyboard-driven, powerful once learned |
| Emacs | Very customisable |

---

## 2. Why does it exist?

Not every task needs a heavy tool. An editor starts quickly, uses little memory and gives you full control. It is perfect for:

- Small scripts.
- Quick edits on any file type.
- Machines with limited resources.

---

## 3. When should I use it?

Use an editor when:

- You write short programs.
- You edit configuration files.
- You work on many different languages in one tool.
- You prefer a fast, minimal environment.

Switch to an IDE when the project grows and you want deeper tools.

---

## 4. How does it work?

### Turning an editor into a Python tool

Most editors become much stronger with extensions. In VS Code, for example:

1. Install the **Python** extension.
2. Select your interpreter.
3. Use the Run button or the integrated terminal.

### Basic workflow

```text
Write code -> Save -> Run in terminal -> Read output -> Fix -> Repeat
```

### Good habits in any editor

- Show line numbers.
- Use 4 spaces for indentation.
- Turn on "trim trailing whitespace."
- Use a consistent file encoding (UTF-8).

---

## 5. Syntax and rules

Editor settings that matter for Python:

1. **Indent with spaces:** 4 spaces per level.
2. **Tab key inserts spaces:** avoids mixing tabs and spaces.
3. **UTF-8 encoding:** safest default.
4. **End of file newline:** many tools expect it.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: A small program to write in any editor

```python
def greet(name):
    return "Hello, " + name

print(greet("World"))
```

### Example 2: See hidden indentation problems

```python
def check(x):
    if x > 0:
        return "positive"
    return "not positive"

print(check(5))
```

Turn on "show whitespace" in your editor and see how the spaces are displayed.

### Example 3: Practice

Set up your editor so pressing the Tab key inserts four spaces, then write a function with an `if` block.

---

## 8. Common mistakes

### Mistake 1: Mixing tabs and spaces

Causes `TabError` or `IndentationError`.

### Mistake 2: Not saving before running

The terminal runs the saved file, not what you see on screen.

### Mistake 3: Using a word processor like Word

It adds hidden formatting and smart quotes that break code.

---

## 9. Edge cases

### 1. Smart quotes

Pasting `“text”` instead of `"text"` causes a `SyntaxError`.

### 2. Line endings

Windows and Linux use different line endings. Most editors can convert them.

### 3. Large files

Some editors become slow with huge files.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| IDE | A fuller environment |
| Extension / Plugin | Add-on features for an editor |
| Syntax highlighting | Coloured code |
| Indentation | Spaces at the start of a line |
| UTF-8 | Standard text encoding |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can set up an editor for Python.
- [ ] I know how to avoid tab/space mix-ups.
- [ ] I can run a script from my editor.
