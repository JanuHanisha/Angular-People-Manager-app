# People Manager (Angular 8)

A small Single Page Application (SPA) built with Angular 8 to manage a list of people. It provides:
- List all people
- Edit a person
- Delete a person

Data is fetched from the public API https://reqres.in.

## Tech
- Angular 8, Angular Router
- HttpClient for REST calls
- Reactive Forms

## Live Data API
- GET https://reqres.in/api/users?page=1
- GET https://reqres.in/api/users/:id
- PUT https://reqres.in/api/users/:id
- DELETE https://reqres.in/api/users/:id

Note: reqres.in echoes updates and returns 204 on delete (demo-friendly).

## Getting Started

Prerequisites:
- Node.js 14.x or 16.x recommended (Angular 8 may not work on Node 18+)
- Angular CLI 8: `npm i -g @angular/cli@8`

Install and run:
1. `npm install`
2. `npm start`
3. Open http://localhost:4200

## Project Structure
- `src/app/people` – features for people list, edit, delete
- `src/app/people/services/people.service.ts` – API calls
- `src/app/app-routing.module.ts` – routes: `/people`, `/people/:id/edit`, `/people/:id/delete`

## What to Submit
Upload this repository to your GitHub account and submit the link.

## Screens
- All People: table with pagination and actions
- Edit: reactive form with validation
- Delete: confirmation screen

## Accessibility & UX
- Clear focusable buttons and helper messages
- Form validation with helpful errors
- Loading and error states for network calls

---
Made for the Rightdoctors Angular 7/8 assignment.
