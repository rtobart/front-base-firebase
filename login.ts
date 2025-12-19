// login.ts
import 'dotenv/config';
import { login } from './firebase-client.js';
import { callApi } from './api-client.js';

async function main() {
  // 1️⃣ login firebase
  const user = await login(
    'newuser2@mail.com',
    'PasswordSegura123#',
  );

  // 2️⃣ obtener token
  const token = await user.getIdToken();

  console.log('TOKEN:', token.slice(0, 20), '...');

  // 3️⃣ llamar backend
  const me = await callApi(token, '/auth');
  console.log('Backend:', me);
}

main().catch(console.error);
