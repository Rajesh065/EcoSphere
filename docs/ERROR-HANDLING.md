# Error Handling Practices

## Input validation

Validate user-provided values before using them in calculations.

## Numeric values

- Reject non-finite numeric values.
- Avoid calculations with missing activity amounts.
- Check units before applying emission factors.
- Provide understandable validation messages.

## Browser storage

Handle unavailable or malformed stored data carefully. Provide a recoverable user experience when stored information cannot be read.

## Application failures

Do not silently hide important failures. Provide useful feedback without exposing private information or internal implementation details.

## Debugging

Record the affected page, browser environment and steps needed to reproduce an issue.