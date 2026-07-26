import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function randomSoundEffect(): string {
  const effects = ['BAM!', 'POW!', 'BOOM!', 'WHOOSH!', 'ZAP!', 'CRACK!', 'SMASH!'];
  return effects[Math.floor(Math.random() * effects.length)];
}
