import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { SideBarComponent } from './sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  imports: [LayoutComponent, SideBarComponent],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('atividade');
}
