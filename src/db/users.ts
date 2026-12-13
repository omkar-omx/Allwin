import { eq } from 'drizzle-orm';
import { db } from './index.ts';
import { transactions, users } from './schema.ts';

export async function getOrCreateFirebaseUser(
  uid: string,
  email: string,
  allocatedId: number,
  welcomeBonus: number,
  requireDeposit: boolean,
  nowStr: string
) {
  try {
    const safeEmail = (email || '').trim().toLowerCase();
    const fallbackMobile = `fb_${uid.slice(0, 14)}`;
    const nickName = safeEmail ? safeEmail.split('@')[0].slice(0, 20) : `AllWin${allocatedId}`;
    const result = await db
      .insert(users)
      .values({
        id: allocatedId,
        uid,
        email: safeEmail,
        mobile: fallbackMobile,
        password: '',
        nickName,
        owncode: `86783${allocatedId}3`,
        invitecode: '86783100013',
        balance: Number(welcomeBonus.toFixed(2)),
        lockedWelcomeBonus: requireDeposit ? Number(welcomeBonus.toFixed(2)) : 0,
        hasDeposited: !requireDeposit || welcomeBonus <= 0,
        vipLevel: 0,
        vipExp: 0,
        claimedVipRewards: [],
        vipRecords: [],
        userPhoto: '1',
        status: 1,
        createdate: nowStr,
        lastLogin: nowStr,
        token: '',
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email: safeEmail,
          lastLogin: nowStr,
          updatedAt: new Date(),
        },
      })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

export async function getTransactionsForFirebaseUid(uid: string) {
  try {
    return await db
      .select({
        id: transactions.id,
        type: transactions.type,
        amount: transactions.amount,
        channel: transactions.channel,
        reference: transactions.reference,
        status: transactions.status,
        createdAt: transactions.createdAt,
      })
      .from(transactions)
      .innerJoin(users, eq(transactions.userId, users.id))
      .where(eq(users.uid, uid));
  } catch (error) {
    console.error('Database query failed:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}
