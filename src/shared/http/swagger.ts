import { readFileSync } from 'node:fs';
import { Router } from 'express';
import { load } from 'js-yaml';
import swaggerUi from 'swagger-ui-express';

const OPENAPI_FILE = new URL('../../../openapi.yaml', import.meta.url);
const openApiSpec = load(readFileSync(OPENAPI_FILE, 'utf8')) as Record<
  string,
  unknown
>;

export const swaggerRouter = Router();
swaggerRouter.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));
