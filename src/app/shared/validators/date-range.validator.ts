import { AbstractControl, ValidationErrors } from '@angular/forms';

export function dateInRange(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (!value) return null;

  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const maxDate = new Date(today);
  maxDate.setFullYear(today.getFullYear() + 1);

  if (date < today) return { past: true };
  if (date > maxDate) return { tooFar: true };
  return null;
}