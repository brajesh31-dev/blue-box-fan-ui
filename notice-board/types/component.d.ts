export type ControlId = "entry" | "post" | "query" | "undo";
export type OutputId = "notices" | "status" | "summary";
export type ComponentSlug = "notice-board";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
