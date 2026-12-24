export type ControlId = "day" | "export" | "row" | "title";
export type OutputId = "date" | "event" | "seat" | "status" | "summary" | "ticket";
export type ComponentSlug = "event-ticket";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
