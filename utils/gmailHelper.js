const Imap = require('imap');
const { simpleParser } = require('mailparser');

/**
 * Connects to Gmail via IMAP and retrieves the password reset link
 * from the most recent unread email with "reset" in the subject.
 *
 * @param {string} user        - Your Gmail address (e.g. noorejannat19@gmail.com)
 * @param {string} appPassword - Your Gmail App Password from .env
 * @returns {Promise<string|null>} - The reset URL or null if not found
 */
async function getResetLinkFromGmail(user, appPassword) {
  return new Promise((resolve, reject) => {
    const imap = new Imap({
      user,
      password: appPassword,
      host: 'imap.gmail.com',
      port: 993,
      tls: true,
      tlsOptions: { rejectUnauthorized: false },
    });

    imap.once('ready', () => {
      imap.openBox('INBOX', false, (err) => {
        if (err) {
          imap.end();
          return reject(err);
        }

        // Search for unread emails with "reset" in the subject
        imap.search(['UNSEEN', ['SUBJECT', 'reset']], (err, results) => {
          if (err) {
            imap.end();
            return reject(err);
          }

          if (!results || results.length === 0) {
            imap.end();
            return resolve(null); // No matching email found
          }

          // Take the most recent one (last in results array)
          const latestUid = results[results.length - 1];
          const fetch = imap.fetch(latestUid, { bodies: '' });

          fetch.on('message', (msg) => {
            msg.on('body', (stream) => {
              simpleParser(stream, (err, parsed) => {
                if (err) {
                  imap.end();
                  return reject(err);
                }

                // Try plain text first, fall back to HTML
                const bodyText = parsed.text || parsed.html || '';

                // Extract the reset URL from the email body
                const match = bodyText.match(
                  /https?:\/\/[^\s"<>\]]+reset[^\s"<>\]]+/i
                );

                imap.end();
                resolve(match ? match[0].trim() : null);
              });
            });
          });

          fetch.once('error', (err) => {
            imap.end();
            reject(err);
          });
        });
      });
    });

    imap.once('error', (err) => reject(err));
    imap.connect();
  });
}

module.exports = { getResetLinkFromGmail };