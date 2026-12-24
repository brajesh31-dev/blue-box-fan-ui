export type ControlId = "player" | "reset" | "swap";
export type OutputId = "court" | "status" | "summary";
export type ComponentSlug = "court-positions";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
