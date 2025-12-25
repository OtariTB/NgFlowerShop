import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  testimonials = [
    {
      quote: "Ordered flowers online and they were the best bouquet! Impressed everyone around. Highly recommend this flower shop!",
      author: "Ronald Richards"
    },
    {
      quote: "Amazing service and beautiful arrangements. The delivery was right on time and the flowers lasted for weeks!",
      author: "Sarah Johnson"
    },
    {
      quote: "Best florist in Kyiv! Their wedding decorations made our special day absolutely magical.",
      author: "Emily Davis"
    }
  ];

  currentTestimonial = signal(0);

  nextTestimonial() {
    this.currentTestimonial.update(i => (i + 1) % this.testimonials.length);
  }

  prevTestimonial() {
    this.currentTestimonial.update(i => (i - 1 + this.testimonials.length) % this.testimonials.length);
  }

  setTestimonial(index: number) {
    this.currentTestimonial.set(index);
  }
}
