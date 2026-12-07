import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: '<footer><p>TechAgenda · Projeto avaliativo SENAI/SC · Front-End Angular</p></footer>',
  styles: `
    footer {
      background: var(--primaria-escura);
      color: #fff;
      text-align: center;
      padding: 0.5rem 1rem;
    }
  `,
})
export class Footer {}
