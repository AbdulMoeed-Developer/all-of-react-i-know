export function isEmail(value) {
  if (typeof value !== 'string') return false;
  return value.includes('@');
}

export function isNotEmpty(value) {
  if (typeof value !== 'string') return false;
  return value.trim() !== '';
}

export function hasMinLength(value, minLength) {
  if (typeof value !== 'string') return false;
  return value.trim().length >= minLength;
}

export function isEqualToOtherValue(value, otherValue) {
  if (typeof value !== 'string' || typeof otherValue !== 'string') return false;
  return value === otherValue;
}
