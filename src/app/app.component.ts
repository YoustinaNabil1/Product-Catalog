import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponentComponent } from './navbar-component/navbar-component.component';
import { ProductsComponentComponent } from './products-component/products-component.component';
import { FooterComponentComponent } from './footer-component/footer-component.component';

@Component({
  selector: 'app-root',
  imports: [NavbarComponentComponent, ProductsComponentComponent, FooterComponentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class App {
  protected readonly title = signal('Ecommerece-product-browser');
}
