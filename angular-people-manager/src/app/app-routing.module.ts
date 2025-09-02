import { NgModule } from "@angular/core"
import { type Routes, RouterModule } from "@angular/router"
import { PeopleListComponent } from "./people/people-list/people-list.component"
import { PersonEditComponent } from "./people/person-edit/person-edit.component"
import { PersonDeleteComponent } from "./people/person-delete/person-delete.component"

const routes: Routes = [
  { path: "", redirectTo: "people", pathMatch: "full" },
  { path: "people", component: PeopleListComponent },
  { path: "people/:id/edit", component: PersonEditComponent },
  { path: "people/:id/delete", component: PersonDeleteComponent },
  { path: "**", redirectTo: "people" },
]

@NgModule({
  imports: [RouterModule.forRoot(routes, { initialNavigation: "enabled" })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
