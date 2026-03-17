import dotenv from 'dotenv';
import { app } from './app';

dotenv.config();

const port = 3010;

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
  });
}

export { app };
