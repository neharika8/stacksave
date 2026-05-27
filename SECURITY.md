# Abuse Protection

This application uses a honeypot spam prevention strategy.

A hidden field named `website` is included in form submissions. Real users never fill this field, but spam bots frequently populate all available inputs automatically.

If the honeypot field contains data:
- the request is ignored
- no database write occurs
- no transactional email is sent

This approach was selected because it:
- avoids user friction
- requires no CAPTCHA
- works effectively for low-volume SaaS lead generation