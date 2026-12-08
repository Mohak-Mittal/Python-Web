---
title: "CSV Writing"
type: python-concept
level: 4
topic: 20
tags: [csv-writing]
---

## 1. What is it?

**CSV writing uses `csv.writer` (rows from lists) or `csv.DictWriter` (rows from dictionaries) to create correct CSV files.**

```python
import csv

rows = [{"name": "Asha", "age": 21}, {"name": "Ravi", "age": 25}]

with open("people.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "age"])
    writer.writeheader()
    writer.writerows(rows)
```

---

## 2. Why does it exist?

Exported data must be quoted and escaped correctly so other programs can read it.

---

## 3. When should I use it?

Use `DictWriter` when you have dictionaries, `writer` for lists or tuples.

---

## 4. How does it work?

### writer

```python
import csv
with open("out.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["name", "city"])
    w.writerow(["Asha", "Delhi, India"])        # quoted automatically
    w.writerows("Ravi", "Pune"], ["Meena", "Goa")
```

### DictWriter

```python
w = csv.DictWriter(f, fieldnames=["name", "age"], extrasaction="ignore", restval="")
w.writeheader()
w.writerow({"name": "Asha", "age": 21, "extra": 1})   # extra ignored
```

### Options

```python
csv.writer(f, delimiter=";", quoting=csv.QUOTE_ALL, lineterminator="\n")
```

### Append

```python
with open("out.csv", "a", newline="", encoding="utf-8") as f:
    csv.writer(f).writerow(["new", "row"])
```

### To a string

```python
import io
buf = io.StringIO()
csv.writer(buf).writerow([1, "a,b"])
print(buf.getvalue())
```

### Excel

```python
open("excel.csv", "w", newline="", encoding="utf-8-sig")
```

### Values

Non-strings are converted with `str()`; `None` becomes an empty field.

---

## 5. Syntax and rules

```text
csv.writer(f)   csv.DictWriter(f, fieldnames)   writeheader()   writerow()   writerows()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Quoting

```python
import csv, io
buf = io.StringIO()
csv.writer(buf).writerow(["a", "b,c", 'd"e'])
print(buf.getvalue().strip())
```

### Example 2: DictWriter to string

```python
buf = io.StringIO()
w = csv.DictWriter(buf, fieldnames=["x", "y"])
w.writeheader(); w.writerow({"x": 1, "y": 2})
print(buf.getvalue().strip().splitlines())
```

### Example 3: Quote all

```python
buf = io.StringIO()
csv.writer(buf, quoting=csv.QUOTE_ALL).writerow([1, "a"])
print(buf.getvalue().strip())
```

### Example 4: Practice

Export a list of dictionaries to a CSV file and read it back to verify.

---

## 8. Common mistakes

### Mistake 1: Missing `newline=""` (blank lines on Windows).

### Mistake 2: Forgetting `writeheader()`.

### Mistake 3: Dictionary keys not in `fieldnames` (`ValueError`).

---

## 9. Edge cases

### 1. `None` writes an empty field.

### 2. Line terminator defaults to `\r\n`.

### 3. Excel may need the BOM encoding.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| csv Module | Overview |
| CSV Reading | The reverse |
| File Modes (Level 04) | `w`, `a` |
| Newline Handling | `newline=""` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write CSV files correctly.
- [ ] I use `newline=""`.
