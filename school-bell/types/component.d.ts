export type ControlId = "next" | "time";
export type OutputId = "clock" | "day" | "status" | "summary";
export type ComponentSlug = "school-bell";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
