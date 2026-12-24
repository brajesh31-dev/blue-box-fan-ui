export type ControlId = "line" | "x" | "y";
export type OutputId = "call" | "dot" | "status" | "summary";
export type ComponentSlug = "line-call";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
