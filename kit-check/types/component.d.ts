export type ControlId = "all" | "clear" | "export";
export type OutputId = "bar" | "kit" | "status" | "summary";
export type ComponentSlug = "kit-check";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
