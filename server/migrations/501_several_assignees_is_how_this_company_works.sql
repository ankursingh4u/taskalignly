/*
 * Several people on a task, for every project here.
 *
 * This deployment's own call: every project it already has, in the bin or
 * not, is turned on once, and the column's own default stays as it is
 * upstream — a copy or an import still carries the switch its source had
 * (`http/overview.ts`, `http/taskalignlyImport.ts`), and the Linear import
 * still decides from what it reads (`http/linearImport.ts`). Only where a
 * project is made from nothing — `POST /api/projects` and the sample
 * project a new workspace starts with — is told to start on, in
 * `projects.ts` beside this.
 */
update project set several_assignees = true where several_assignees = false;
