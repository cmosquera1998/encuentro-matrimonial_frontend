import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

declare const $: any;
declare interface RouteInfo {
  path?: string;
  title: string;
  icon?: string;
  class: string;
  tooltip?: string;
  type?: 'link' | 'dropDown' | 'icon' | 'separator' | 'extLink' | 'action';
  action?: 'logout';
  sub?: IChildItem[];
}

interface IChildItem {
  path?: string;
  title: string;
  icon: string;
  class: string;
  type?: string;
  sub?: IChildItem[];
}

export const ROUTES: RouteInfo[] = [
  { path: '/usuariosGrid', title: 'Lista usuarios', icon: 'pe-7s-add-user', class: '', type: 'link' },
  { path: '/primerPilarGrid', title: 'Pilares', icon: '', class: '', type: 'link' },
  { path: '/primerPilarGrid', title: 'Primer pilar', icon: 'pe-7s-plugin', class: '', type: 'link' },
  { path: '/segundoPilarGrid', title: 'Segundo pilar', icon: 'pe-7s-plugin', class: '', type: 'link' },
  { path: '/tercerPilarGrid', title: 'Tercer pilar', icon: 'pe-7s-plugin', class: '', type: 'link' },
  { path: '/cuartoPilarGrid', title: 'Cuarto pilar', icon: 'pe-7s-plugin', class: '', type: 'link' },
  { path: '/matrimoniosGrid', title: 'Formación', icon: '', class: '', type: 'link' },
  { path: '/matrimoniosGrid', title: 'Matrimonios', icon: 'pe-7s-leaf', class: '', type: 'link' },
  { path: '/sacerdotesGrid', title: 'Sacerdotes', icon: 'pe-7s-id', class: '', type: 'link' },
  { path: '/reportes', title: 'Reportes', icon: 'pe-7s-id', class: '', type: 'link' },
  { title: 'Cerrar sesión', icon: 'pe-7s-power', class: '', type: 'action', action: 'logout' }
];

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent implements OnInit {
  menuItems: RouteInfo[];
  openSidebar: boolean = true;

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit() {
    this.menuItems = ROUTES.filter(menuItem => menuItem);
  }

  onMenuClick(menuItem: RouteInfo): void {
    if (menuItem.type === 'action' && menuItem.action === 'logout') {
      this.authService.logout();
      return;
    }

    if (menuItem.path) {
      this.router.navigate([menuItem.path]);
    }
  }

  isMobileMenu() {
    if ($(window).width() > 991) {
      return false;
    }
    return true;
  }
}
