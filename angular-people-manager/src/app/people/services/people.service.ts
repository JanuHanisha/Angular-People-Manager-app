import { Injectable } from "@angular/core"
import type { HttpClient } from "@angular/common/http"
import { environment } from "../../../environments/environment"
import type { Observable } from "rxjs"
import { map } from "rxjs/operators"
import type { Person } from "../models/person"

interface ListResponse {
  page: number
  per_page: number
  total: number
  total_pages: number
  data: Person[]
}

interface SingleResponse {
  data: Person
}

@Injectable({ providedIn: "root" })
export class PeopleService {
  private base = environment.apiBaseUrl

  constructor(private http: HttpClient) {}

  list(page = 1): Observable<ListResponse> {
    return this.http.get<ListResponse>(`${this.base}/users?page=${page}`)
  }

  get(id: number): Observable<Person> {
    return this.http.get<SingleResponse>(`${this.base}/users/${id}`).pipe(map((r) => r.data))
  }

  update(id: number, payload: Partial<Person>): Observable<any> {
    return this.http.put(`${this.base}/users/${id}`, payload)
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/users/${id}`)
  }
}
