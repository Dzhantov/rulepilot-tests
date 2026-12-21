import { Client } from 'pg';

export function createWaitlistCleanupClient(): Client {
    if (process.env.TEST_ENV !== 'stage') {
        throw new Error('Waitlist cleanup requires TEST_ENV=stage.');
    }

    const connectionString = process.env.STAGING_CLEANUP_DATABASE_URL?.trim();
    const expectedHost = process.env.STAGING_CLEANUP_DATABASE_HOST?.trim();
    if (!connectionString || !expectedHost) {
        throw new Error('Set STAGING_CLEANUP_DATABASE_URL and STAGING_CLEANUP_DATABASE_HOST.');
    }

    let databaseUrl: URL;
    try {
        databaseUrl = new URL(connectionString);
    } catch {
        throw new Error('STAGING_CLEANUP_DATABASE_URL is not a valid URL.');
    }

    if (databaseUrl.protocol !== 'postgresql:' || databaseUrl.hostname !== expectedHost) {
        throw new Error('The cleanup database URL must use PostgreSQL and match the configured staging host.');
    }

    return new Client({ connectionString });
}
export async function verifyWaitlistCleanupPermissions(db: Client) {
    const { rows } = await db.query<{ allowed: boolean }>(`
        SELECT
            has_table_privilege('public."WaitlistEntry"', 'SELECT')
            AND has_table_privilege('public."WaitlistEntry"', 'DELETE')
            AS allowed
    `);

    if (!rows[0]?.allowed) {
        throw new Error('The staging cleanup role needs SELECT and DELETE on WaitlistEntry.');
    }
}

// Cleans up the waitlist entry for the given email address. 
// This is used for cleaning up test data after running tests that create waitlist entries.
export async function cleanupWaitlistEntry(db: Client, email: string) {
    await db.query(
        'DELETE FROM public."WaitlistEntry" WHERE "email" = $1',
        [email],
    );
}

export async function waitlistEntryExists(db: Client, email: string): Promise<boolean> {
    const { rows } = await db.query<{ exists: boolean }>(
        'SELECT EXISTS (SELECT 1 FROM public."WaitlistEntry" WHERE "email" = $1)',
        [email],
    );

    return rows[0].exists;
}