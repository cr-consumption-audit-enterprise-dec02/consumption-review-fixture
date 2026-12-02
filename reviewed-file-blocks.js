export function reviewedFileBlocks(fileCount, filesPerBlock) {
  if (!Number.isInteger(fileCount) || fileCount < 0) {
    throw new RangeError("Expected a nonnegative file count");
  }
  return Math.round(fileCount / filesPerBlock);
}
