import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { FooterComponent } from './components/footer/footer.component'; // ✅ THÊM NÀY

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ProductCardComponent,
    NavBarComponent,
    FooterComponent, // ✅ THÊM NÀY
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  products = [
  {
    id: 1,
    name: "HỒNG TRÀ TRỨNG KHỦNG LONG",
    price: 26000,
    imageUrl: "assets/doraemon.png"
  },
  {
    id: 2,
    name: "TRÀ SỮA LONG CHÂU",
    price: 29000,
    imageUrl: "assets/item2.png"
  },
  {
    id: 3,
    name: "Ô LONG Ô MAI CHANH DÂY",
    price: 27000,
    imageUrl: "assets/item3.png"
  },
  {
    id: 4,
    name: "TRÀ XANH Ô MAI CHANH DÂY",
    price: 27000,
    imageUrl: "assets/item4.png"
  }
];
}
