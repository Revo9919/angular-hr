# Employee list

A small Angular 22 exercise: list employees, open one, add a new one. It practises feature modules, lazy loading, route parameters and forms.

The employees live in memory, so the list goes back to its three examples when you reload the page.

## Run it

You need the Node.js version that [Angular 22 supports](https://angular.dev/reference/versions).

```
npm install
npm start
```

Then open http://localhost:4200. Run the tests with `npm test`.

## Code

| Path | Purpose |
| --- | --- |
| `src/app/features/employees/employee-data.ts` | The example employees |
| `src/app/features/employees/employees-routing-module.ts` | The three routes |
| `src/app/features/employees/pages` | List, details and add pages |
