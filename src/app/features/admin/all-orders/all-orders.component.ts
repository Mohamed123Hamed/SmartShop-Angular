import { Component } from '@angular/core';
import { GenericComponentComponent } from "../../../shared/components/generic-component/generic-component.component";

@Component({
  selector: 'app-all-orders',
  imports: [GenericComponentComponent],
  templateUrl: './all-orders.component.html',
  styleUrl: './all-orders.component.css'
})
export class AllOrdersComponent {

}
