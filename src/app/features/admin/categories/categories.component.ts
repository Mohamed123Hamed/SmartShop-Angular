import { Component } from '@angular/core';
import { GenericComponentComponent } from "../../../shared/components/generic-component/generic-component.component";

@Component({
  selector: 'app-categories',
  imports: [GenericComponentComponent],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent {

}
