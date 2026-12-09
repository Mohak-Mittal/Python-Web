---
title: "calendar"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`calendar` prints calendars and answers date questions such as leap years and weekdays.**

```python
import calendar
print(calendar.isleap(2024), calendar.monthrange(2026, 2))
print(calendar.month_name[12], calendar.day_abbr[0])
print(calendar.month(2026, 12))
```

```text
True (calendar.SUNDAY, 28)
December Mon
   December 2026
Mo Tu We Th Fr Sa Su
    1  2  3  4  5  6
 7  8  9 10 11 12 13
14 15 16 17 18 19 20
21 22 23 24 25 26 27
28 29 30 31
```

---

## 2. Why does it exist?
Handy for "how many days are in this month" or "which weekday does the 1st fall on".

---

## 4. How does it work?
`monthrange(y, m)` returns (weekday of the 1st, number of days). Monday is 0. `TextCalendar` and `HTMLCalendar` render whole years.
> 🧠 **Remember:** weekdays run 0 (Monday) to 6 (Sunday).

---

## 8. Common mistakes
### Mistake 1: Assuming Sunday is 0
In `calendar` and `datetime.weekday()`, Monday is 0.

---

## 10. Related concepts
- datetime
- time
- zoneinfo

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
