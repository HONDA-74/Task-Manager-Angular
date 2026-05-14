import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  features = [
    {
      icon: '⚡',
      title: 'Zoneless Architecture',
      desc: 'Built with Angular signals and OnPush change detection — no Zone.js overhead.',
    },
    {
      icon: '🔒',
      title: 'Route Guards',
      desc: 'Auth & Guest guards protect every route. Access is always intention-driven.',
    },
    {
      icon: '📦',
      title: 'Lazy Loading',
      desc: 'Feature modules load on demand. Faster initial bundle, better performance.',
    },
    {
      icon: '📝',
      title: 'Smart Forms',
      desc: 'Template-driven login + Reactive signup — each form using the right Angular strategy.',
    },
  ];

  stack = ['Angular 18+', 'TypeScript', 'Signals API', 'Reactive Forms', 'LocalStorage Auth'];
}
