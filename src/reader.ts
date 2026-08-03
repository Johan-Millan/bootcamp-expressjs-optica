import { readFile } from 'fs/promises';
import { join } from 'path';
import type { Glasses } from './types.js';

export async function readGlasses(): Promise<Glasses[]> {
  const filePath = join(import.meta.dirname, '..', 'data', 'glasses.json');
  const raw = await readFile(filePath, 'utf-8');
  return JSON.parse(raw) as Glasses[];
}