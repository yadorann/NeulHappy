
import { serve } from "@akanjs/service";

export class DujjoncooService extends serve("dujjoncoo" as const, { serverMode: "batch" }, () => ({})) {}
