import { Routes } from '@angular/router';
import { SearchproductComponent } from './searchproduct/searchproduct.component';
import { ProductlistComponent } from './productlist/productlist.component';

export const routes: Routes = [
    {path:'',redirectTo:'searchproduct',pathMatch:'full'},
    {path:'searchproduct',component:SearchproductComponent},
    {path:'productlist',component:ProductlistComponent}
];
