import { SERVER } from '../api/api';

export const DIETARY_TAGS = ['vegetarian', 'vegan', 'halal', 'gluten-free'];
export const ALLERGENS = ['milk', 'gluten', 'eggs', 'nuts', 'soy', 'sesame'];

export const money = (qepik) => (qepik / 100).toFixed(2) + ' AZN';
export const toQepik = (azn) => Math.round(Number(azn) * 100);

export const discount = (original, price) => (((original - price) / original) * 100).toFixed(1);

export const dateTime = (iso) =>
  new Date(iso).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });

export function toInputDate(iso) {
  const date = new Date(iso);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

export const imageUrl = (path) => (path?.startsWith('http') ? path : SERVER + (path ?? '/images/food-rescue.svg'));

export function average(reviews) {
  if (reviews.length === 0) return 0;
  return reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length;
}