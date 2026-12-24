export type ControlId = "pa" | "pb" | "reset" | "undo";
export type OutputId = "a" | "b" | "result" | "status" | "summary";
export type ComponentSlug = "badminton-score";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
