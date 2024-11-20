import crypto from 'crypto';

const uuid = process.env.NEXT_HOLIDAYO_ENCODE_SECRET!;
const encodeSalt = process.env.NEXT_HOLIDAYO_ENCODE_SALT!;

// Generate the encryption key
const salt = Buffer.from(encodeSalt);
// @ts-expect-error node outdated types
const key = crypto.pbkdf2Sync(uuid, salt, 100000, 32, 'sha256');

export function encryptId(id: string): string {
    if (!id) {
        return '<invalid_id>';
    }
    // Generate a random IV for each encryption
    const iv = crypto.randomBytes(16);
    // @ts-expect-error node outdated types
    const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);

    // Encrypt the ID
    let encryptedId = cipher.update(id, 'utf8', 'hex');
    encryptedId += cipher.final('hex');

    // Prepend the IV to the ciphertext
    return `${iv.toString('hex')}:${encryptedId}`;
}

export function decryptId(encryptedId: string): string {
    if (!encryptedId) {
        return '<invalid_encrypted_id>';
    }
    // Split the IV and the encrypted data
    const [ivHex, ciphertext] = encryptedId.split(':');
    if (!ivHex || !ciphertext) {
        throw new Error('Invalid encrypted ID format');
    }

    const iv = Buffer.from(ivHex, 'hex');
    // @ts-expect-error node outdated types
    const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);

    // Decrypt the ciphertext
    let decryptedId = decipher.update(ciphertext, 'hex', 'utf8');
    decryptedId += decipher.final('utf8');

    return decryptedId;
}
