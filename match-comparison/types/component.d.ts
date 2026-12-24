export type ControlId = "away" | "home" | "swap";
export type OutputId = "graph" | "margin" | "status" | "summary";
export type ComponentSlug = "match-comparison";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
