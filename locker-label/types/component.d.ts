export type ControlId = "club" | "name" | "num" | "save";
export type OutputId = "bg" | "initial" | "label" | "number" | "sport" | "status" | "summary";
export type ComponentSlug = "locker-label";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
