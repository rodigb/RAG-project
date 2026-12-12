import { setupServer } from "msw/node";

/**
 * MSW server for tests. Mock the backend at the network boundary.
 * Add shared handlers here; override per test with `server.use(...)`.
 */
export const server = setupServer();
