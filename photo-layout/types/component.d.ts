export type ControlId = "color" | "save" | "text";
export type OutputId = "border" | "caption" | "frame" | "status" | "summary";
export type ComponentSlug = "photo-layout";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
