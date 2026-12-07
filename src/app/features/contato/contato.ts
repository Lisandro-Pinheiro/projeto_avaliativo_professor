// TEMPLATE-DRIVEN: as regras ficam no HTML e o modelo é um objeto simples.
import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageHeader } from '@shared/components/page-header/page-header';

@Component({
  selector: 'app-contato',
  imports: [FormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, PageHeader],
  templateUrl: './contato.html',
})
export class Contato {
  private readonly aviso = inject(MatSnackBar);
  protected modelo = { nome: '', email: '', mensagem: '' };

  enviar(formulario: NgForm): void {
    if (formulario.invalid) {
      formulario.control.markAllAsTouched();
      return;
    }
    // Simulação: não há back-end para receber a mensagem.
    this.aviso.open('Mensagem enviada. Obrigado!', 'OK', { duration: 5000 });
    formulario.resetForm();
  }
}
