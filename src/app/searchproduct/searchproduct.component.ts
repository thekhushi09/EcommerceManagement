import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-searchproduct',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './searchproduct.component.html',
  styleUrl: './searchproduct.component.css'
})
export class SearchproductComponent implements OnInit {
 products: any[] = [];
  searchText: string = '';
  filteredProducts: any[] = [];

  constructor(private service: ProductService) {}

  ngOnInit() {
    this.service.getProducts().subscribe(data => {
      this.products = data;
      this.filteredProducts = data;
    });
  }

 search() {
  const value = this.searchText.toLowerCase().trim();

  if (!value) {
    this.filteredProducts = this.products;
    return;
  }

  this.filteredProducts = this.products.filter(p =>
    p.pname.toLowerCase().includes(value)
  );
}
}
