import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../header/header';
import { Footer } from '../../footer/footer';
import { NotificationComponent } from '../../notification/notification';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, Header, Footer, NotificationComponent],
  templateUrl: './main-layout.html',
  styles: [`
    .main-content {
      min-height: calc(100vh - 56px - 60px);
    }
  `],
})
export class MainLayout {}
