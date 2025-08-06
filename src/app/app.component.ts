import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NavBarComponent, ProductCardComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  products = [
  {
    id: 1,
    name: "HỒNG TRÀ TRỨNG KHỦNG LONG",
    price: 26000,
    imageUrl: "assets/item1.png"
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
  },
  {
    id: 5,
    name: "TRÀ SỮA Ô LONG KHOAI MÔN NGHIỀN",
    price: 27000,
    imageUrl: "assets/item5.png"
  },
  {
    id: 6,
    name: "TRÀ SỮA KHOAI MÔN NGHIỀN",
    price: 27000,
    imageUrl: "assets/item6.png"
  },
  {
    id: 7,
    name: "TRÀ Ô LONG BÍ ĐAO",
    price: 27000,
    imageUrl: "assets/item7.png"
  },
  {
    id: 8,
    name: "BẤT BẢO NGÔ GIA (NGỌT)",
    price: 27000,
    imageUrl: "assets/item8.png"
  },
  {
    id: 9,
    name: "HỒNG TRÀ KEM TƯƠI",
    price: 27000,
    imageUrl: "assets/item9.png"
  },
  
];
}
