import { profile, navItems, socialLinks } from '@/data/profile';
import { sectionJsonResponse } from '@/lib/apiResponse';

export const dynamic = 'force-dynamic';

export async function GET() {
  return sectionJsonResponse('profile', { profile, navItems, socialLinks });
}
