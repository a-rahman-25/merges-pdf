export const MAX_AI_FILE_BYTES = 20 * 1024 * 1024;
export function validateAiFile(file: Pick<File, 'size'>): void {
  if (file.size > MAX_AI_FILE_BYTES) throw new Error('Please choose an AI document of 20 MB or smaller.');
}