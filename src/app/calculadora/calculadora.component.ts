import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalculadoraService } from '../calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  pantalla = '0';
  primerNumero: number | null = null;
  operador: string | null = null;
  reiniciarPantalla = false;
  error: string | null = null;

  constructor(private calculadoraService: CalculadoraService) {}

  agregarDigito(digito: string): void {
    this.error = null;

    if (this.reiniciarPantalla) {
      this.pantalla = digito === '.' ? '0.' : digito;
      this.reiniciarPantalla = false;
      return;
    }

    if (digito === '.' && this.pantalla.includes('.')) {
      return;
    }

    this.pantalla =
      this.pantalla === '0' && digito !== '.' ? digito : this.pantalla + digito;
  }

  seleccionarOperador(op: string): void {
    this.error = null;

    if (this.pantalla === 'Error') {
      this.limpiar();
    }

    if (this.primerNumero !== null && this.operador && !this.reiniciarPantalla) {
      this.calcularResultado();
      if (this.error) {
        return;
      }
    }

    const valorActual = parseFloat(this.pantalla);
    if (Number.isNaN(valorActual)) {
      this.error = 'Entrada no válida';
      this.pantalla = 'Error';
      return;
    }

    this.primerNumero = valorActual;
    this.operador = op;
    this.reiniciarPantalla = true;
  }

  calcularResultado(): void {
    if (this.primerNumero === null || this.operador === null) {
      return;
    }

    const segundoNumero = parseFloat(this.pantalla);

    try {
      const resultado = this.calculadoraService.calcular(
        this.primerNumero,
        segundoNumero,
        this.operador
      );
      this.pantalla = String(resultado);
      this.primerNumero = null;
      this.operador = null;
      this.reiniciarPantalla = true;
      this.error = null;
    } catch (err) {
      this.error = err instanceof Error ? err.message : 'Error de cálculo';
      this.pantalla = 'Error';
      this.primerNumero = null;
      this.operador = null;
      this.reiniciarPantalla = true;
    }
  }

  limpiar(): void {
    this.pantalla = '0';
    this.primerNumero = null;
    this.operador = null;
    this.reiniciarPantalla = false;
    this.error = null;
  }
}