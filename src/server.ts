import { app } from './app';
import { db } from './config/db';

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`server running on http://localhost:${port}`);
  db.query('SELECT * FROM users');
});
