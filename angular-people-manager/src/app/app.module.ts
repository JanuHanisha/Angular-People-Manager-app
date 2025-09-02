import { BrowserModule } from "@angular/platform-browser"
import { NgModule } from "@angular/core"
import { HttpClientModule } from "@angular/common/http"
import { ReactiveFormsModule } from "@angular/forms"

import { AppRoutingModule } from "./app-routing.module"
import { AppComponent } from "./app.component"
import { PeopleListComponent } from "./people/people-list/people-list.component"
import { PersonEditComponent } from "./people/person-edit/person-edit.component"
import { PersonDeleteComponent } from "./people/person-delete/person-delete.component"

@NgModule({
  declarations: [AppComponent, PeopleListComponent, PersonEditComponent, PersonDeleteComponent],
  imports: [BrowserModule, HttpClientModule, ReactiveFormsModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
