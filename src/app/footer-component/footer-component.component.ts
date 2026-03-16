import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer-component',
  imports: [CommonModule],
  templateUrl: './footer-component.component.html',
  styleUrl: './footer-component.component.css',
})
export class FooterComponentComponent {
  today: Date = new Date();

}
