---
title: "zoneinfo"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`zoneinfo` (3.9+) gives time zones from the IANA database, like `Asia/Kolkata`.**

```python
from datetime import datetime
from zoneinfo import ZoneInfo

utc = datetime(2026, 12, 9, 12, 0, tzinfo=ZoneInfo("UTC"))
ist = utc.astimezone(ZoneInfo("Asia/Kolkata"))
print(ist)   # 2026-12-09 17:30:00+05:30
```

---

## 2. Why does it exist?
It handles daylight-saving changes correctly, which a fixed offset can't. Convert with `astimezone`.

---

## 4. How does it work?
On Windows (or minimal containers) install the `tzdata` package so the zone files exist. `zoneinfo.available_timezones()` lists names.
> 💡 **Tip:** store UTC, convert to local only for display.

---

## 8. Common mistakes
### Mistake 1: Using fixed offsets for DST zones
The offset changes during the year.

---

## 10. Related concepts
- datetime
- time
- calendar

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
