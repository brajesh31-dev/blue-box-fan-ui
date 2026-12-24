export type ControlId = "lap" | "pause" | "reset" | "start";
export type OutputId = "clock" | "laps" | "status" | "summary";
export type ComponentSlug = "lap-clock";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
