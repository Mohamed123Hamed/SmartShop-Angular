import { NgFor, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Input } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-generic-component',
  imports: [ReactiveFormsModule, NgFor, NgIf],
  templateUrl: './generic-component.component.html',
  styleUrl: './generic-component.component.css',
})
export class GenericComponentComponent {
  @Input() apiUrl: string = '';
  @Input() columns: string[] = ['name'];
  @Input() viewOnly: boolean = false;

  items: any[] = [];
  pagedItems: any[] = [];
  form: FormGroup;

  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 0;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {
    this.form = this.fb.group({});
  }

  ngOnInit() {
    this.initForm();
    this.loadItems();
  }

  initForm() {
    const group: any = {};
    this.columns.forEach((col) => (group[col] = ['', Validators.required]));
    group['id'] = [''];
    this.form = this.fb.group(group);
  }

  loadItems() {
    this.http.get<any>(this.apiUrl).subscribe((res) => {
      this.items = res.data ? res.data : res;
      this.totalPages = Math.ceil(this.items.length / this.pageSize);
      this.setPage(this.currentPage);
    });
  }

  setPage(page: number) {
    if (page < 1) page = 1;
    if (page > this.totalPages) page = this.totalPages;
    this.currentPage = page;

    const startIndex = (page - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedItems = this.items.slice(startIndex, endIndex);
  }

  nextPage() {
    this.setPage(this.currentPage + 1);
  }

  prevPage() {
    this.setPage(this.currentPage - 1);
  }

  save() {
    if (this.form.invalid) return;

    const value = this.form.value;
    if (value.id) {
      this.http.put(`${this.apiUrl}/${value.id}`, value).subscribe(() => {
        this.loadItems();
        this.form.reset();
      });
    } else {
      this.http.post(this.apiUrl, value).subscribe(() => {
        this.loadItems();
        this.form.reset();
      });
    }
  }

  edit(item: any) {
    this.form.patchValue(item);
  }

  delete(id: string) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      this.loadItems();
    });
  }
}
