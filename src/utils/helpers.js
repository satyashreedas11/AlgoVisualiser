import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to conditionally join classNames together
 * and merge tailwind classes without conflicts.
 * 
 * @param {...(string | undefined | null | false)} inputs 
 * @returns {string} merged class string
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Generates an array of random numbers
 * @param {number} length 
 * @param {number} min 
 * @param {number} max 
 * @returns {number[]}
 */
export function generateRandomArray(length = 10, min = 10, max = 100) {
  return Array.from({ length }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

/**
 * Pause execution for a given number of milliseconds
 * @param {number} ms 
 * @returns {Promise<void>}
 */
export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
