
import { endpoint, internal } from "@akanjs/signal";

import * as srv from "../srv";

export class DujjoncooInternal extends internal(srv.dujjoncoo, () => ({})) {}

export class DujjoncooEndpoint extends endpoint(srv.dujjoncoo, () => ({})) {}
  