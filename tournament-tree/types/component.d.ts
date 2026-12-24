export type ControlId = "reset";
export type OutputId = "status" | "summary" | "tree";
export type ComponentSlug = "tournament-tree";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
