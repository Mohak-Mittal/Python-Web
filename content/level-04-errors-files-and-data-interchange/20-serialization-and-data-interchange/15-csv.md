---
title: "CSV"
type: python-concept
level: 4
topic: 20
tags: [csv]
---

## 1. What is it?

**CSV (Comma-Separated Values) is a plain-text format for tables. Each line is a row and values are separated by commas.**

```text
name,age,city
Asha,21,Delhi
Ravi,25,Pune
```

---

## 2. Why does it exist?

Spreadsheets, databases and reports export and import CSV, making it the easiest way to move tabular data.

---

## 3. When should I use it?

Use CSV for simple tables. Use JSON or a database for nested or typed data.

---

## 4. How does it work?

### Features

- One record per line, one field per column.
- Optional header line.
- Values with commas, quotes or new lines are quoted: `"Delhi, India"`.
- A double quote inside a quoted value is written twice (`""`).
- **No types**: everything is text.

### Variants

Delimiter can be a semicolon (many European locales), tab (TSV), pipe `|`.

### Limitations

- No standard for types, dates or encodings.
- Leading zeros and big numbers can be changed by spreadsheet programs (`007` becomes `7`).
- Hard to represent nested data.

### Reading naively (don't)

```python
line = 'Asha,"Delhi, India",21'
print(line.split(","))       # wrong: splits inside quotes
```

Use the `csv` module instead.

### Encoding

Use UTF-8; Excel often needs `utf-8-sig` (BOM) for correct accents.

---

## 5. Syntax and rules

```text
header,line
value1,value2
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Naive split problem

```python
line = 'Asha,"Delhi, India"'
print(line.split(","))
```

### Example 2: Proper parse

```python
import csv, io
print(next(csv.reader(io.StringIO(line))))
```

### Example 3: Quote doubling

```python
buf = io.StringIO()
csv.writer(buf).writerow(['say "hi"'])
print(buf.getvalue().strip())
```

### Example 4: Practice

Write a small CSV by hand with a field containing a comma and a quote, then parse it with `csv`.

---

## 8. Common mistakes

### Mistake 1: Splitting on commas manually.

### Mistake 2: Forgetting the type is always text.

### Mistake 3: Encoding issues in Excel.

---

## 9. Edge cases

### 1. Line breaks inside quoted fields are allowed.

### 2. Empty fields are common.

### 3. Different dialects exist.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| csv Module | Parsing and writing |
| CSV Reading / Writing | Details |
| TSV | Tab variant |
| JSON | Typed alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand the CSV format.
- [ ] I know why to use the `csv` module.
