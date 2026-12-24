export type ControlId = "club" | "reset";
export type OutputId = "available" | "floor" | "status" | "summary";
export type ComponentSlug = "gym-allocation";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
