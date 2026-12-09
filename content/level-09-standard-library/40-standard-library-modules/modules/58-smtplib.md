---
title: "smtplib"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`smtplib` sends email through an SMTP server.**

```python
import smtplib
from email.message import EmailMessage

msg = EmailMessage()
msg["From"], msg["To"], msg["Subject"] = "me@x.org", "you@y.org", "Hello"
msg.set_content("Sent from Python")

with smtplib.SMTP("smtp.example.com", 587) as s:
    s.starttls()
    s.login("user", "app-password")
    s.send_message(msg)
```

---

## 2. Why does it exist?
Combine it with `email.message.EmailMessage`. Use `starttls()` (port 587) or `SMTP_SSL` (port 465) so credentials are encrypted.

---

## 4. How does it work?
Many providers require app passwords or OAuth. Keep credentials in environment variables, not in code.
> ⚠️ **Watch out:** never commit passwords to source control.

---

## 8. Common mistakes
### Mistake 1: Skipping `starttls()`
Credentials travel unencrypted.

---

## 10. Related concepts
- email
- imaplib
- ssl

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
