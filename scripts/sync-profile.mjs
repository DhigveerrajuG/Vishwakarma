import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const username = process.env.GITHUB_USERNAME || 'DhigveerrajuG';
const token = process.env.GITHUB_TOKEN || '';

const headers = {
  'User-Agent': 'Vishwakarma-Profile-Sync',
  Accept: 'application/vnd.github+json',
  ...(token ? { Authorization: `Bearer ${token}` } : {})
};

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${url} failed: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Vishwakarma-Profile-Sync' } });
  return res.ok ? res.text() : '';
}

function extractHighlights(readme) {
  const match = readme.match(/### Recent Highlights[^\n]*\n([\s\S]*?)(?=\n---|\n###|$)/i);
  if (!match) return [];
  return match[1]
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- '))
    .map((line) =>
      line
        .slice(2)
        .replace(/\*\*/g, '')
        .replace(/\s*\(\[[^\]]+\]\([^)]+\)\)/g, '')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/https?:\/\/\S+/g, '')
        .replace(/\s{2,}/g, ' ')
        .replace(/\.\s*\./g, '.')
        .trim()
    )
    .filter(Boolean)
    .slice(0, 5);
}

async function main() {
  const [user, repos, readme] = await Promise.all([
    fetchJson(`https://api.github.com/users/${username}`),
    fetchJson(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100&type=owner`),
    fetchText(`https://raw.githubusercontent.com/${username}/${username}/main/README.md`)
  ]);

  const filteredRepos = repos
    .filter((r) => !r.fork && r.name.toLowerCase() !== username.toLowerCase())
    .map((r) => ({
      name: r.name,
      description: r.description || '',
      url: r.html_url,
      language: r.language || '',
      stars: r.stargazers_count || 0,
      forks: r.forks_count || 0,
      topics: Array.isArray(r.topics) ? r.topics : [],
      updatedAt: r.updated_at
    }));

  const payload = {
    syncedAt: new Date().toISOString(),
    user: {
      login: user.login,
      name: user.name || 'Dhigveerraju G',
      bio: user.bio || '',
      location: user.location || 'Bengaluru, India',
      publicRepos: user.public_repos || filteredRepos.length,
      followers: user.followers || 0,
      profileUrl: user.html_url,
      linkedinUrl: 'https://in.linkedin.com/in/dhigveerraju-g-69737036b'
    },
    highlights: extractHighlights(readme),
    repositories: filteredRepos
  };

  const __dirname = dirname(fileURLToPath(import.meta.url));
  const outPath = resolve(__dirname, '..', 'data', 'profile.json');
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`Synced ${filteredRepos.length} repositories to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
