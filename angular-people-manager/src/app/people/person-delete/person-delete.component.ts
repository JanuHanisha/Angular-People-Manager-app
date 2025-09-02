import { Component, type OnInit } from "@angular/core"
import type { PeopleService } from "../services/people.service"
import type { ActivatedRoute, Router } from "@angular/router"

@Component({
  selector: "app-person-delete",
  templateUrl: "./person-delete.component.html",
})
export class PersonDeleteComponent implements OnInit {
  id!: number
  busy = false
  error: string | null = null
  done = false

  constructor(
    private peopleService: PeopleService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get("id"))
  }

  confirm() {
    this.busy = true
    this.error = null
    this.peopleService.delete(this.id).subscribe({
      next: () => {
        this.busy = false
        this.done = true
        setTimeout(() => this.router.navigate(["/people"]), 800)
      },
      error: (err) => {
        this.busy = false
        this.error = "Failed to delete. Please try again."
        console.error(err)
      },
    })
  }

  cancel() {
    this.router.navigate(["/people"])
  }
}
