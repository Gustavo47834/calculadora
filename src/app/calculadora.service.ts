import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CalculadoraService {
  calcular(a: number, b: number, op: string): number {
    if (Number.isNaN(a) || Number.isNaN(b) || !Number.isFinite(a) || !Number.isFinite(b)) {
      throw new Error('Ingresa números válidos');
    }

    switch (op) {
      case '+':
        return a + b;
      case '-':
      case '−':
        return a - b;
      case '*':
      case '×':
        return a * b;
      case '/':
      case '÷':
        if (b === 0) {
          throw new Error('No se puede dividir entre 0');
        }
        return a / b;
      default:
        throw new Error(`Operación no soportada: ${op}`);
    }
  }
}