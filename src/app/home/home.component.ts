import { Component } from '@angular/core';
import { NavComponent } from "./Components/nav/nav.component";
import { ProductsComponent } from './Components/products/products.component';
import { FooterComponent } from './Components/footer/footer.component';
import { CategoriesComponent } from './Components/categories/categories.component';

@Component({
  selector: 'app-home',
  imports: [NavComponent , ProductsComponent ,CategoriesComponent, FooterComponent ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
