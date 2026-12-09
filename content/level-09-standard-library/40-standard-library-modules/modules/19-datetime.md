---
title: "datetime"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`datetime` handles dates, times, and differences between them: `date`, `time`, `datetime` and `timedelta`.**

```python
from datetime import date, datetime, timedelta, timezone
d = date(2026, 12, 25)
print(d.weekday(), d.isoformat(), d + timedelta(days=7))
dt = datetime(2026, 1, 31, 18, 30, tzinfo=timezone.utc)
print(dt.strftime("%d %b %Y %H:%M"), dt.isoformat())
print((date(2026, 12, 25) - date(2026, 12, 1)).days)
print(datetime.strptime("2026-03-05", "%Y-%m-%d").month)
```

```text
4 2026-12-25 2027-01-01
31 Jan 2026 18:30 2026-01-31T18:30:00+00:00
24
3
```

---

## 2. Why does it exist?
Use `timedelta` for arithmetic, `strftime`/`strptime` for formatting and parsing, and `fromisoformat` for ISO text.

---

## 4. How does it work?
Naive datetimes (no timezone) are easy to misuse. Store times in UTC and convert for display. `datetime.now(timezone.utc)` replaces the deprecated `utcnow()`.
> ⚠️ **Watch out:** never subtract a naive datetime from an aware one: `TypeError`.

---

## 8. Common mistakes
### Mistake 1: Using naive datetimes across time zones
Attach a timezone.

---

## 10. Related concepts
- time
- zoneinfo
- calendar

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
