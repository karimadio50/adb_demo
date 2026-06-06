import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'fcfa', standalone: true })
export class CurrencyFcfaPipe implements PipeTransform {
  transform(value: number | null | undefined, showCurrency = true): string {
    if (value === null || value === undefined) return '';
    const formatted = new Intl.NumberFormat('fr-FR').format(value);
    return showCurrency ? `${formatted} FCFA` : formatted;
  }
}
