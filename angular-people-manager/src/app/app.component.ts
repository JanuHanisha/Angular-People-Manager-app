import { Component } from "@angular/core"

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styles: [
    `
    .brand { display: flex; align-items: center; gap: 8px; font-weight: 800; color: var(--brand); }
    header .container { display: flex; align-items: center; justify-content: space-between; padding: 16px 24px; }
  `,
  ],
})
export class AppComponent {}
