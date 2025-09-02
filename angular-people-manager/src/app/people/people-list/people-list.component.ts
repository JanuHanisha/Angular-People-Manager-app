import { Component, type OnInit } from "@angular/core"
import type { PeopleService } from "../services/people.service"
import type { Person } from "../models/person"
import type { Router } from "@angular/router"

@Component({
  selector: "app-people-list",
  templateUrl: "./people-list.component.html",
})
export class PeopleListComponent implements OnInit {
  loading = false
  error: string | null = null

  people: Person[] = []
  page = 1
  totalPages = 1
  total = 0
  perPage = 0

  constructor(
    private peopleService: PeopleService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.fetch()
  }

  fetch(page: number = this.page) {
    this.loading = true
    this.error = null
    this.peopleService.list(page).subscribe({
      next: (res) => {
        this.people = res.data
        this.page = res.page
        this.totalPages = res.total_pages
        this.total = res.total
        this.perPage = res.per_page
        this.loading = false
      },
      error: (err) => {
        this.error = "Failed to load people. Please try again."
        this.loading = false
        console.error(err)
      },
    })
  }

  next() {
    if (this.page < this.totalPages) this.fetch(this.page + 1)
  }
  prev() {
    if (this.page > 1) this.fetch(this.page - 1)
  }

  edit(person: Person) {
    this.router.navigate(["/people", person.id, "edit"])
  }

  confirmDelete(person: Person) {
    this.router.navigate(["/people", person.id, "delete"])
  }
}
