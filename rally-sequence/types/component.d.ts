export type ControlId = "reset" | "save" | "undo";
export type OutputId = "rally" | "status" | "summary";
export type ComponentSlug = "rally-sequence";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
