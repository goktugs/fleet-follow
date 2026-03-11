import { createServer } from "node:http";

import { getAppConfig } from "./config/env.js";
import { createApp } from "./http/create-app.js";
import { createIo } from "./realtime/create-io.js";

const config = getAppConfig();
const app = createApp({ clientOrigin: config.clientOrigin });
const server = createServer(app);

createIo(server, { clientOrigin: config.clientOrigin });

server.listen(config.port, () => {
  console.info(`FleetFollow server listening on port ${config.port}`);
});
