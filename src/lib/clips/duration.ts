export function calculateClipDuration(
  startSeconds: number,
  endSeconds: number
): number {
  if (startSeconds < 0) {
    throw new Error("startSeconds must be non-negative");
  }
  if (startSeconds >= endSeconds) {
    throw new Error("endSeconds must be greater than startSeconds");
  }
  return endSeconds - startSeconds;
}
