// POST /api/admin/login — вход в панель заявок по паролю (переменная ADMIN_PASSWORD).
import { json, readJson, checkPassword, createSession, env } from '../lib/common.mjs';

export default async (req) => {
  // GET — диагностика: только заданы ли переменные и их точные названия (значения НЕ показываются)
  if (req.method === 'GET') {
    const names = Object.keys(process.env).filter((k) => /admin|session|password|callmebot|notify|telegram/i.test(k));
    return json({
      adminPasswordConfigured: !!env('ADMIN_PASSWORD'),
      sessionSecretConfigured: !!env('SESSION_SECRET'),
      whatsappConfigured: !!(env('NOTIFY_WHATSAPP_PHONE') && env('CALLMEBOT_APIKEY')),
      telegramConfigured: !!(env('TELEGRAM_BOT_TOKEN') && env('TELEGRAM_CHAT_ID')),
      telegramRecipients: env('TELEGRAM_CHAT_ID').split(/[,;\s]+/).filter(Boolean).length,
      similarVariableNames: names.map((n) => JSON.stringify(n)),
    });
  }
  if (req.method !== 'POST') return json({ error: 'method' }, 405);
  const body = await readJson(req);
  if (!env('ADMIN_PASSWORD')) return json({ error: 'not_configured' }, 503);
  if (!checkPassword(body?.password)) {
    await new Promise((r) => setTimeout(r, 800)); // замедляем подбор пароля
    return json({ error: 'wrong_password' }, 401);
  }
  return json({ token: createSession(30) });
};

export const config = { path: '/api/admin/login' };
