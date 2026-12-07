import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-confirmar-exclusao',
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Excluir evento</h2>
    <mat-dialog-content
      >Excluir "{{ titulo }}"? Esta ação não pode ser desfeita.</mat-dialog-content
    >
    <mat-dialog-actions align="end">
      <button mat-button type="button" [mat-dialog-close]="false">Manter</button>
      <button mat-flat-button type="button" [mat-dialog-close]="true">Excluir</button>
    </mat-dialog-actions>
  `,
})
export class ConfirmarExclusao {
  protected readonly titulo = inject<string>(MAT_DIALOG_DATA);
}
