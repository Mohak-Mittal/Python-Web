---
title: "Python Execution Process"
type: python-concept
level: 1
topic: 1
tags: [python-execution-process]
---

## 1. What is it?

**The Python execution process is the series of steps Python follows from reading your code to showing the result.**

The short version:

```text
Source code (.py)
      |
      v
Tokens  -->  Parse tree / AST  -->  Bytecode  -->  Python Virtual Machine  -->  Output
```

Python does **not** turn your file straight into machine code. It first makes bytecode, then the virtual machine runs that bytecode.

---

## 2. Why does it exist?

Knowing the process helps you:

- Understand why syntax errors appear **before** anything runs.
- Know what `__pycache__` is.
- Read tracebacks with more confidence.
- Learn how tools like `dis` work.

---

## 3. When should I use it?

Use this knowledge when you:

- Debug import or caching problems.
- Wonder why code does or does not run.
- Study performance and optimisation.
- Learn how Python differs from compiled languages like C.

---

## 4. How does it work?

### Stage 1: Reading and tokenizing

The text is cut into small pieces called **tokens**: names, numbers, operators and so on.

```python
total = 10 + 5
```

Tokens: `total`, `=`, `10`, `+`, `5`.

### Stage 2: Parsing

Python checks that the tokens follow the grammar and builds a tree called the **AST** (Abstract Syntax Tree).

```python
import ast

tree = ast.parse("total = 10 + 5")
print(ast.dump(tree, indent=2))
```

### Stage 3: Compiling to bytecode

The tree is turned into bytecode instructions.

```python
import dis

def add(a, b):
    return a + b

dis.dis(add)
```

### Stage 4: Execution by the PVM

The Python Virtual Machine reads the bytecode one instruction at a time and performs it.

### Caching

Bytecode of imported modules is stored in `__pycache__` as `.pyc` files so it can be reused.

---

## 5. Syntax and rules

There is no syntax for this process. But these tools let you look inside:

| Tool | What it shows |
|---|---|
| `tokenize` | The tokens of source code |
| `ast` | The syntax tree |
| `dis` | The bytecode |
| `compile()` | Builds a code object from text |

---

## 6. Parameters and return values

`compile(source, filename, mode)` is the built-in that performs compilation:

- `source`: the code as text
- `filename`: a label used in error messages
- `mode`: `"exec"`, `"eval"` or `"single"`

It returns a **code object**, which can be run with `exec()` or `eval()`.

---

## 7. My practical examples

### Example 1: Compile and run text

```python
code = compile("print(2 + 3)", "<demo>", "exec")
exec(code)
```

Output:

```text
5
```

### Example 2: See tokens

```python
import io
import tokenize

source = "x = 5 + 2\n"
for tok in tokenize.generate_tokens(io.StringIO(source).readline):
    print(tok.type, repr(tok.string))
```

### Example 3: Spot a syntax error before running

```python
try:
    compile("if True print('hi')", "<test>", "exec")
except SyntaxError as e:
    print("Syntax error found:", e.msg)
```

### Example 4: Practice

Use `dis.dis()` on a function with an `if` statement and count the instructions.

---

## 8. Common mistakes

### Mistake 1: Thinking Python runs code line by line with no checking first

The whole file is parsed first. A syntax error on line 50 stops the run before line 1.

### Mistake 2: Thinking bytecode is machine code

It is an internal instruction set for the virtual machine.

### Mistake 3: Thinking `.pyc` files are needed to run

They are an optional speed-up cache.

---

## 9. Edge cases

### 1. Runtime errors happen later

`1 / 0` has valid syntax, so it fails only when executed.

### 2. The main script is not cached

Only imported modules get `.pyc` files.

### 3. Bytecode differs between versions

A `.pyc` for 3.11 cannot run on 3.12.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Tokenizer | Splits text into tokens |
| AST | Tree representation of code |
| Bytecode | Instructions for the PVM |
| PVM | Executes bytecode |
| dis | Module to view bytecode |
| __pycache__ | Folder with cached bytecode |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can describe the four stages.
- [ ] I can use `dis` and `ast`.
- [ ] I can explain `.pyc` files.
