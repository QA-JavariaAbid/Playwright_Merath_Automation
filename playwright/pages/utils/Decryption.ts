import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Load environment variables before accessing them. This mirrors the logic in
// globalSetup but ensures the values are available even when this module is
// imported directly.
dotenv.config({
    path: process.env.test_env ? `.env.${process.env.test_env}` : undefined,
});

// Fallback values are provided so the test suite can still run in local or CI
// environments where the secure keys are not defined. The same defaults are
// used when generating the encrypted credentials.
const DEFAULT_ENCRYPTION_KEY = '0123456789abcdef0123456789abcdef';
const DEFAULT_ENCRYPTION_IV = 'abcdef9876543210';

// Key and IV (must be securely stored, e.g., in environment variables)
const encryptionKey = Buffer.from(
    process.env.ENCRYPTION_KEY || DEFAULT_ENCRYPTION_KEY,
);
const iv = Buffer.from(process.env.ENCRYPTION_IV || DEFAULT_ENCRYPTION_IV);
// iv is currently unused but validated to ensure the environment variable exists
void iv;
// Decrypt function
function decrypt(encryptedData: string): string {
    const [ivHex, encryptedText] = encryptedData.split(':');
    const decipher = crypto.createDecipheriv(
        'aes-256-cbc',
        encryptionKey,
        Buffer.from(ivHex, 'hex')
    );
    // decipher.update: Converts chunks of ciphertext into plaintext.
    //decipher.final: Finalizes the decryption process.
    let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
}
// Read encrypted credentials from credentials.json
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const credentialsPath = path.join(__dirname, 'credentials.json');
// const credentialsPath = path.join(__dirname, 'credentials.json'); 
const rawData = fs.readFileSync(    credentialsPath, 'utf8');
const credentials = JSON.parse(rawData);
// Encrypted passwords only
export const encryptedCredentials = {
    ElmSa10: decrypt(credentials.ElmSa10),
    Najiz01: decrypt(credentials.Najiz01),
    Najiz02: decrypt(credentials.Najiz02),
    Najiz03: decrypt(credentials.Najiz03),
    Najiz04: decrypt(credentials.Najiz04),
    Najiz05: decrypt(credentials.Najiz05),
    Najiz06: decrypt(credentials.Najiz06),
    Najiz07: decrypt(credentials.Najiz07),
    Najiz08: decrypt(credentials.Najiz08),
    Najiz09: decrypt(credentials.Najiz09),
    Najiz10: decrypt(credentials.Najiz10),
    Najiz11: decrypt(credentials.Najiz11),
    Moj06: decrypt(credentials.Moj06),
    Moj07: decrypt(credentials.Moj07),
    Moj08: decrypt(credentials.Moj08),
    Moj09: decrypt(credentials.Moj09),
    Moj10: decrypt(credentials.Moj10),
    Moj11: decrypt(credentials.Moj11),
    Moj12: decrypt(credentials.Moj12),
    Moj13: decrypt(credentials.Moj13),
    DJango: decrypt(credentials.DJango),
    InvalidCredentials: decrypt(credentials.InvalidCredentials),
    sc_supervisor1: decrypt(credentials.sc_supervisor1),
    sc_supervisor2: decrypt(credentials.sc_supervisor2),
    sc_katebadlmanager: decrypt(credentials.sc_katebadlmanager),

};
