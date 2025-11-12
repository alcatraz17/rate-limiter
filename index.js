import express, { json } from 'express';
import cors from 'cors';
const app = express();

import router from './src/routes/test.js';

app.use(json());
app.use(cors());

app.get('/healthCheck', (req, res) => {
  console.log(req);
  return res.status(200).json({
    data: [],
    message: 'Running'
  });
});

app.use('/api', router);

app.listen(3030, () => {
  console.log('App running on port 3030');
});
