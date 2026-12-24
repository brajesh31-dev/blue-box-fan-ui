export type ControlId = "kind" | "save" | "undo";
export type OutputId = "rate" | "status" | "summary" | "zones";
export type ComponentSlug = "shot-chart";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
