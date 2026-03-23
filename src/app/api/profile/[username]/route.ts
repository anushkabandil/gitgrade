/**
 * GET /api/profile/[username]
 * Returns profile + repos + scoring for a GitHub user.
 */
import { NextRequest, NextResponse } from 'next/server';
import { fetchProfileData, parseGitHubError } from '@/lib/github';
import { scoreProfile } from '@/lib/scoring';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ username: string }> },
) {
  const { username } = await params;

  if (!username || username.length > 39) {
    return NextResponse.json({ error: 'Invalid username.' }, { status: 400 });
  }

  try {
    const { user, repos } = await fetchProfileData(username);
    const scoring = scoreProfile(user, repos);

    return NextResponse.json({ user, repos, scoring }, { status: 200 });
  } catch (err) {
    const { message, status } = parseGitHubError(err);
    return NextResponse.json({ error: message }, { status });
  }
}
