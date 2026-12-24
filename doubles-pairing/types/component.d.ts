export type ControlId = "one" | "pair" | "reset" | "two";
export type OutputId = "available" | "pairs" | "status" | "summary";
export type ComponentSlug = "doubles-pairing";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
