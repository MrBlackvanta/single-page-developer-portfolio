export function offsetFromCenter(position: number, length: number) {
  if (length === 0) return 0;

  const offset = (position / length) * 2 - 1;
  return Math.min(1, Math.max(-1, offset));
}
