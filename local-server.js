// Local-only composition: the same service handlers, with no HTTP proxies or bindings.
const express = require('express');
const app = express();
app.disable('x-powered-by');
const services = {
  '/practical-05': require('./practical-05/server'),
  '/practical-06': require('./practical-06/server'),
  '/practical-07': require('./practical-07/server'),
  '/practical-08': require('./practical-08/server'),
  '/practical-09': require('./practical-09/server'),
  '/practical-10': require('./practical-10/server'),
  '/practical-13': require('./practical-13/server'),
  '/practical-14': require('./practical-14/server'),
  '/practical-15': require('./practical-15/server'),
};
for (const [prefix, service] of Object.entries(services)) {
  app.use(prefix, service);
}
app.use(require('./server'));
module.exports = app;
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`All 15 practicals: http://localhost:${port}`));
}
