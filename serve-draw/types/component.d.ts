export type ControlId = "clear" | "draw" | "undo";
export type OutputId = "coin" | "history" | "status" | "summary";
export type ComponentSlug = "serve-draw";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
