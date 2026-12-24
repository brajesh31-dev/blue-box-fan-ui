export type ControlId = "minus" | "plus" | "reset" | "target";
export type OutputId = "pages" | "progress" | "reading" | "status" | "summary";
export type ComponentSlug = "goal-notebook";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
