export type ControlId = "reset" | "tube" | "undo" | "use";
export type OutputId = "status" | "stock" | "summary" | "total";
export type ComponentSlug = "shuttle-stock";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
