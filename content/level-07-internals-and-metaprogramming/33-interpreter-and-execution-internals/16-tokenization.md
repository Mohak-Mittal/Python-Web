---
title: "Tokenization"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**Tokenization is the first compile step: splitting source text into tokens such as names, numbers, operators and indentation markers.**

```python
import io, tokenize
src = "x = 3 + y\n"
toks = tokenize.generate_tokens(io.StringIO(src).readline)
for t in toks:
    if t.type in (tokenize.NAME, tokenize.OP, tokenize.NUMBER):
        print(tokenize.tok_name[t.type], t.string)
```

```text
NAME x
OP =
NUMBER 3
OP +
NAME y
```

---

## 2. Why does it exist?
Tokens are the "words" the parser turns into sentences. Indentation becomes explicit INDENT and DEDENT tokens.

---

## 4. How does it work?
The `tokenize` module reproduces this stage in pure Python for tools like formatters. Comments and whitespace are visible there, though the compiler discards them.

---

## 8. Common mistakes
### Mistake 1: Splitting code with `str.split()`
Strings and comments break that approach; use `tokenize`.

---

## 10. Related concepts
- Parsing
- AST
- Python Compiler

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
