import crypto from 'crypto';

const uuid = process.env.HOLIDAYO_ENCODE_SECRET;
const encodeSalt = process.env.HOLIDAYO_ENCODE_SALT;
const iv = crypto.randomBytes(16).toString('hex');

const salt = Buffer.from(encodeSalt!);
// @ts-expect-error outdated node types
const key = crypto.pbkdf2Sync(uuid!, salt, 100000, 32, 'sha256');

export function encryptId(id: string): string {
    // @ts-expect-error outdated node types
    const cipher = crypto.createCipheriv(
        'aes-256-cbc',
        // @ts-expect-error outdated node types
        Buffer.from(key),
        Buffer.from(iv, 'hex'),
    );
    let encryptedId = cipher.update(id, 'utf8', 'hex');
    encryptedId += cipher.final('hex');
    return encryptedId;
}

export function decryptId(encryptedId: string): string {
    // @ts-expect-error outdated node types
    const decipher = crypto.createDecipheriv(
        'aes-256-cbc',
        // @ts-expect-error outdated node types
        Buffer.from(key),
        Buffer.from(iv, 'hex'),
    );
    let decryptedId = decipher.update(encryptedId, 'hex', 'utf8');
    decryptedId += decipher.final('utf8');
    return decryptedId;
}
