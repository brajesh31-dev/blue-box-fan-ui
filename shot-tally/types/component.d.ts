export type ControlId = "attempts" | "made" | "reset";
export type OutputId = "fill" | "pct" | "ratio" | "status" | "summary";
export type ComponentSlug = "shot-tally";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
