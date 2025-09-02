import { Component, type OnInit } from "@angular/core"
import type { PeopleService } from "../services/people.service"
import type { ActivatedRoute, Router } from "@angular/router"
import { type FormBuilder, Validators } from "@angular/forms"
import type { Person } from "../models/person"

@Component({
  selector: "app-person-edit",
  templateUrl: "./person-edit.component.html",
})
export class PersonEditComponent implements OnInit {
  id!: number
  loading = false
  saving = false
  error: string | null = null
  success: string | null = null

  form = this.fb.group({
    first_name: ["", [Validators.required, Validators.minLength(2)]],
    last_name: ["", [Validators.required, Validators.minLength(2)]],
    email: ["", [Validators.required, Validators.email]],
    avatar: [""],
  })

  constructor(
    private fb: FormBuilder,
    private peopleService: PeopleService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get("id"))
    this.fetch()
  }

  fetch() {
    this.loading = true
    this.error = null
    this.peopleService.get(this.id).subscribe({
      next: (person: Person) => {
        this.form.patchValue(person)
        this.loading = false
      },
      error: (err) => {
        this.error = "Failed to load person."
        this.loading = false
        console.error(err)
      },
    })
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched()
      return
    }
    this.saving = true
    this.error = null
    this.success = null

    // reqres.in echoes back the payload with updatedAt; fields can be arbitrary
    this.peopleService.update(this.id, this.form.value).subscribe({
      next: (res) => {
        this.saving = false
        this.success = "Saved successfully!"
        // Optionally navigate back after a short delay
        setTimeout(() => this.router.navigate(["/people"]), 800)
      },
      error: (err) => {
        this.saving = false
        this.error = "Failed to save changes."
        console.error(err)
      },
    })
  }

  cancel() {
    this.router.navigate(["/people"])
  }
}
