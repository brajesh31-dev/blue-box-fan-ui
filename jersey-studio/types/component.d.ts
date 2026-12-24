export type ControlId = "color" | "initial" | "num" | "save";
export type OutputId = "initials" | "jersey" | "number" | "shirt" | "status" | "summary";
export type ComponentSlug = "jersey-studio";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
