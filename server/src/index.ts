import { loadServerConfig, isEmailConfigValid } from './config/env.js';
import { createApp } from './app.js';

const config = loadServerConfig();
const app = createApp({ config });

app.listen(config.port, () => {
  console.info(
    `[server] Amana Care API listening on port ${config.port} (env=${config.nodeEnv}, deploy=${config.deployEnv}, emailReady=${isEmailConfigValid(config)})`,
  );
});
