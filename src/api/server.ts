import { port } from '../../common/config.js';
import app from './routers/app.js';

const host = process.env.HOST || '127.0.0.1';

app.listen(port, host, () => {
  console.info(`Hotel API listening on http://${host}:${port}`);
});
