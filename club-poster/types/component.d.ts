export type ControlId = "accent" | "align" | "message" | "save" | "title";
export type OutputId = "body" | "heading" | "poster" | "status" | "summary";
export type ComponentSlug = "club-poster";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
