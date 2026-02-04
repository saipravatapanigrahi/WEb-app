import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'my-angular-nxu';
cursorOuter: HTMLDivElement | null = null;
cursorInner: HTMLDivElement | null = null;

ngOnInit() {
  this.cursorOuter = document.getElementById("cursor") as HTMLDivElement;
  this.cursorInner = document.getElementById("cursor-inner") as HTMLDivElement;

  if (!this.cursorOuter || !this.cursorInner) return;

  document.addEventListener("mousemove", (e: MouseEvent) => {
    const x = e.clientX;
    const y = e.clientY;

    // Outer cursor – instant
    this.cursorOuter!.style.left = `${x}px`;
    this.cursorOuter!.style.top = `${y}px`;

    // Inner cursor – slight delay feel
    this.cursorInner!.style.left = `${x}px`;
    this.cursorInner!.style.top = `${y}px`;
  });
}

}
