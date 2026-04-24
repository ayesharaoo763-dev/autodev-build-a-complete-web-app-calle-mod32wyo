import { FaunaClient } from 'faunadb';

const faunaClient = new FaunaClient(
  'https://db.fauna.com/',
  {
    secret: 'your-fauna-secret-key',
  }
);

export { faunaClient };