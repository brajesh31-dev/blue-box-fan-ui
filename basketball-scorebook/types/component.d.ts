export type ControlId = "clear" | "team" | "undo";
export type OutputId = "away" | "events" | "home" | "status" | "summary";
export type ComponentSlug = "basketball-scorebook";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
