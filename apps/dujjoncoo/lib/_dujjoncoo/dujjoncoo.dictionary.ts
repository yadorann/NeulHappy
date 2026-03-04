
import { serviceDictionary } from "@akanjs/dictionary";

import type { DujjoncooEndpoint } from "./dujjoncoo.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<DujjoncooEndpoint>((fn) => ({}))
  .translate({});
