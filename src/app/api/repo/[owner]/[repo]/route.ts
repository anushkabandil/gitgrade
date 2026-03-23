/**
 * GET /api/repo/[owner]/[repo]
 * Returns repo data + scoring.
 */
import { NextRequest, NextResponse } from 'next/server';
import { fetchRepo, parseGitHubError } from '@/lib/github';
import { scoreRepo } from '@/lib/scoring';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ owner: string; repo: string }> },
) {
  const { owner, repo } = await params;

  if (!owner || !repo) {
    return NextResponse.json({ error: 'Invalid owner or repo name.' }, { status: 400 });
  }

  try {
    const data    = await fetchRepo(owner, repo);
    const scoring = scoreRepo(data);

    return NextResponse.json({ repo: data, scoring }, { status: 200 });
  } catch (err) {
    const { message, status } = parseGitHubError(err);
    return NextResponse.json({ error: message }, { status });
  }
}
