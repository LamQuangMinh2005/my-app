import { Component } from '@angular/core';

@Component({
  selector: 'app-nav-bar',
  standalone: true, // nếu bạn dùng Angular standalone component
  imports: [],
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss'] // ✅ Sửa đúng ở đây
})
export class NavBarComponent {}
