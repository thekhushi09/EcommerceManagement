import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-productlist',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './productlist.component.html',
  styleUrl: './productlist.component.css'
})
export class ProductlistComponent implements OnInit {
products: any[] = [];

  constructor(private service: ProductService) {}

  ngOnInit() {
    this.service.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  deleteProduct(pid: number) {
    this.products = this.products.filter(p => p.pid !== pid);
  }
}
