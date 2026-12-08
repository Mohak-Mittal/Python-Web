---
title: "csv Module"
type: python-concept
level: 4
topic: 20
tags: [csv-module]
---

## 1. What is it?

**The `csv` module reads and writes CSV files correctly, handling quoting, delimiters and line endings.**

```python
import csv

with open("people.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["name", "age"])
    writer.writerow(["Asha", 21])
```

---

## 2. Why does it exist?

CSV looks simple but has many corner cases. The module handles them for you.

---

## 3. When should I use it?

Use it whenever reading or writing CSV or other delimited text.

---

## 4. How does it work?

### Main tools

| Tool | Purpose |
|---|---|
| `csv.reader(f)` | rows as lists |
| `csv.writer(f)` | write rows from lists |
| `csv.DictReader(f)` | rows as dicts (header = keys) |
| `csv.DictWriter(f, fieldnames)` | write dicts |
| `csv.Sniffer` | guess the dialect |
| `csv.register_dialect()` | named settings |

### Always open with `newline=""`

```python
open("data.csv", newline="", encoding="utf-8")
```

### Parameters

```python
csv.reader(f, delimiter=";", quotechar='"', quoting=csv.QUOTE_MINIMAL, skipinitialspace=True)
```

Quoting modes: `QUOTE_MINIMAL` (default), `QUOTE_ALL`, `QUOTE_NONNUMERIC`, `QUOTE_NONE`.

### Dialects

```python
print(csv.list_dialects())      # ['excel', 'excel-tab', 'unix']
```

### Large fields

```python
csv.field_size_limit(10_000_000)
```

### Types

Everything is read as `str`; convert yourself (`int(row["age"])`).

### pandas

For analysis use `pandas.read_csv`.

---

## 5. Syntax and rules

```text
import csv   csv.reader   csv.writer   csv.DictReader   csv.DictWriter
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Round trip

```python
import csv, io
buf = io.StringIO()
csv.writer(buf).writerow(["a,b", 'say "hi"', 3])
print(buf.getvalue().strip())
```

### Example 2: Dialects

```python
import csv
print(sorted(csv.list_dialects()))
```

### Example 3: Delimiter

```python
import csv, io
print(list(csv.reader(io.StringIO("a;b;c"), delimiter=";")))
```

### Example 4: Practice

Convert a semicolon-separated file to a comma-separated one.

---

## 8. Common mistakes

### Mistake 1: Missing `newline=""`.

### Mistake 2: Forgetting to convert types.

### Mistake 3: Wrong delimiter.

---

## 9. Edge cases

### 1. The writer adds quotes only when needed.

### 2. Dialect settings can be overridden per call.

### 3. `QUOTE_NONNUMERIC` makes the reader convert unquoted values to float.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| CSV | Format |
| CSV Reading | reader / DictReader |
| CSV Writing | writer / DictWriter |
| TSV | delimiter='\t' |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use the main csv classes.
- [ ] I open CSV files correctly.
