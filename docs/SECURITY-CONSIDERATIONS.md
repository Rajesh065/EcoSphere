# Security Considerations

## General guidance

Treat all user-provided values as untrusted input.

## Browser application

- Avoid placing secrets in frontend source code.
- Validate values before calculations.
- Avoid unsafe HTML insertion.
- Review third-party dependencies before use.
- Keep error messages free of sensitive information.

## Browser storage

Local browser storage is not a secure replacement for protected server-side storage.

## Deployment

A production deployment should use HTTPS and an appropriate security policy.

## Review

Review dependencies, data handling and application behavior before publishing changes.