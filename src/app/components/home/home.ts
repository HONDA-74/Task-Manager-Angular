import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly currentIndex = signal(0);

  slides = [
    {
      image: '1.png',
      title: 'Manage Your Tasks',
      subtitle: 'Stay organized, stay ahead.',
    },
    {
      image: '2.jpg',
      title: 'Track Your Progress',
      subtitle: 'Every task completed is a victory.',
    },
    {
      image: '3.jpg',
      title: 'Build Great Habits',
      subtitle: 'Small steps, big results.',
    },
  ];

  next(): void {
    this.currentIndex.update(i => (i + 1) % this.slides.length);
  }

  prev(): void {
    this.currentIndex.update(i => (i - 1 + this.slides.length) % this.slides.length);
  }

  goTo(index: number): void {
    this.currentIndex.set(index);
  }
}
