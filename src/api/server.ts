import { port } from '../../common/config.js';
import app from './routers/app.js';

app.listen(port, '127.0.0.1', () => {
  console.info(`Hotel API listening on http://127.0.0.1:${port}`);
});
