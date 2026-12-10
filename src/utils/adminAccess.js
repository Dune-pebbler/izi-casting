import { getDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

/**
 * Whether this email is a super admin: listed in config/superadmin.authorizedUsers.
 * Super admins may use /admin and access every tenant.
 */
export async function isSuperAdminEmail(email) {
  if (!email) return false;
  try {
    const superDoc = await getDoc(doc(db, 'config', 'superadmin'));
    const allowed = superDoc.data()?.authorizedUsers || [];
    return allowed.includes(email);
  } catch (error) {
    console.error('Error checking super admin authorization:', error);
    return false;
  }
}
