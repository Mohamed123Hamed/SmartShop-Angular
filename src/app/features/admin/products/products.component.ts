import { Component } from '@angular/core';
import { GenericComponentComponent } from "../../../shared/components/generic-component/generic-component.component";

@Component({
  selector: 'app-products',
  imports: [GenericComponentComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {

}
