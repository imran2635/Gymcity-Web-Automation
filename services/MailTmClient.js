const BASE = 'https://api.mail.tm';

async function json(url, options = {}) {
  const response = await fetch(url, options);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(`mail.tm ${response.status} ${JSON.stringify(body)}`);
  }
  return body;
}

function extractCode(text) {
  if (!text) {
    return '';
  }
  const match = String(text).match(/\b(\d{4,8})\b/);
  return match ? match[1] : '';
}

class MailTmClient {
  static async createMailbox() {
    const domains = await json(`${BASE}/domains`);
    const list = domains['hydra:member'] || [];
    const domain = list[0] && list[0].domain;
    if (!domain) {
      throw new Error('mail.tm has no domain');
    }
    const address = `gc${Date.now()}${Math.random().toString(36).slice(2, 8)}@${domain}`;
    const password = 'GymCityPass1!';
    await json(`${BASE}/accounts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address, password }),
    });
    const tokenBody = await json(`${BASE}/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address, password }),
    });
    return { address, password, token: tokenBody.token };
  }

  static async waitForCode(mailbox, timeoutMs = 90_000) {
    const started = Date.now();
    while (Date.now() - started < timeoutMs) {
      const list = await json(`${BASE}/messages`, {
        headers: { Authorization: `Bearer ${mailbox.token}` },
      });
      const messages = list['hydra:member'] || [];
      if (messages.length) {
        const full = await json(`${BASE}/messages/${messages[0].id}`, {
          headers: { Authorization: `Bearer ${mailbox.token}` },
        });
        const blob = [full.subject, full.intro, full.text, JSON.stringify(full)].join(' ');
        const code = extractCode(blob);
        if (code) {
          return code;
        }
      }
      await new Promise((resolve) => {
        setTimeout(resolve, 3000);
      });
    }
    throw new Error('No verification code in temp mail');
  }
}

module.exports = { MailTmClient };
