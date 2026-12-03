import { createApp } from './app.ts';
import { createDependencies } from './dependencies.ts';

const port = Number(process.env.PORT) || 3000;
const app = createApp(createDependencies());

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
