import app from "./app.js";
import * as secret from './constants/secrets.js';

app.listen(secret.PORT, () => {
  console.log(`Server is listening on port ${secret.PORT}`);
});
