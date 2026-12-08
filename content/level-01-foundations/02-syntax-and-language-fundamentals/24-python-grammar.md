---
title: "Python Grammar"
type: python-concept
level: 1
topic: 2
tags: [python-grammar]
---

## 1. What is it?

**Python grammar is the formal set of rules that describes exactly which sequences of words and symbols form a valid Python program.**

You already use grammar without noticing: "a statement ends with a new line," "`if` is followed by a condition and a colon."

The official grammar is written in a notation called **PEG** (Parsing Expression Grammar). It is in the Python documentation under "Full Grammar specification."

---

## 2. Why does it exist?

A precise grammar lets the interpreter (and other tools such as editors and linters) decide the same way whether code is valid. It also ensures every Python implementation understands the same language.

---

## 3. When should I use it?

As a beginner you do not need to read the grammar file. It is useful when:

- You want to know exactly why something is a syntax error.
- You are building tools that read Python code.
- You study how new syntax such as `match` was designed.

---

## 4. How does it work?

### From text to a tree

1. **Tokenizer** breaks the text into tokens (names, numbers, operators).
2. **Parser** follows grammar rules to build a tree (AST).
3. **Compiler** turns the tree into bytecode.

### A tiny piece of grammar (simplified)

```text
if_statement:
    'if' condition ':' block
    ('elif' condition ':' block)*
    ['else' ':' block]
```

In words: an `if` statement is the word `if`, a condition, a colon and a block. It may be followed by zero or more `elif` parts and one optional `else` part.

### See the tree yourself

```python
import ast

tree = ast.parse("x = 1 + 2")
print(ast.dump(tree, indent=2))
```

This shows how Python understands the statement: an assignment of an addition to `x`.

### Notation symbols

| Symbol | Meaning |
|---|---|
| `*` | Zero or more |
| `+` | One or more |
| `?` or `[ ]` | Optional |
| `\|` | Choice between options |

---

## 5. Syntax and rules

Grammar rules are not written in your programs. They describe how your programs must look.

Useful tools to explore:

- `ast` module: view the syntax tree.
- `tokenize` module: view tokens.
- `keyword` module: view keywords.

---

## 6. Parameters and return values

`ast.parse(source)` returns an AST object. `ast.dump(tree)` returns a readable text version of it.

---

## 7. My practical examples

### Example 1: Parse an expression

```python
import ast

tree = ast.parse("2 * (3 + 4)", mode="eval")
print(ast.dump(tree.body))
```

### Example 2: Valid or invalid?

```python
import ast

for code in ["x = 5", "x = = 5", "if x: pass"]:
    try:
        ast.parse(code)
        print("valid  :", code)
    except SyntaxError:
        print("invalid:", code)
```

Output:

```text
valid  : x = 5
invalid: x = = 5
valid  : if x: pass
```

### Example 3: Count assignments in code

```python
import ast

tree = ast.parse("a = 1\nb = 2\nprint(a + b)")
count = sum(isinstance(node, ast.Assign) for node in ast.walk(tree))
print(count)
```

Output:

```text
2
```

### Example 4: Practice

Use `ast.dump` on an `if` statement and find the parts: test, body and orelse.

---

## 8. Common mistakes

### Mistake 1: Thinking grammar is only for experts

Even beginners follow it every time they write code.

### Mistake 2: Confusing grammar with meaning

Valid grammar does not guarantee a correct program.

### Mistake 3: Memorising the full grammar

Learn by writing code; look up rules when needed.

---

## 9. Edge cases

### 1. Grammar changes between versions

New syntax like `match` was added in 3.10.

### 2. Soft keywords depend on position

`match` is a keyword only where the grammar expects it.

### 3. Valid grammar can still fail later

`1 / 0` is grammatically correct but raises an error when run.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Syntax | The rules as you see them |
| Tokenizer | Splits text into tokens |
| Parser | Applies grammar rules |
| AST | Tree built from valid code |
| PEG | Notation used for the grammar |
| ast module | Tool for exploring the tree |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can describe tokenizer, parser and AST.
- [ ] I can use `ast.parse` and `ast.dump`.
- [ ] I can explain grammar versus meaning.
