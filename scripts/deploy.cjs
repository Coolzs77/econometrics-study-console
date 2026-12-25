const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const https = require('https');

const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const repoOwner = 'Coolzs77';
const repoName = 'econometrics-study-console';

console.log('[DEPLOY] Starting production build & deployment to GitHub Pages...');

function requestGitHub(pathName, method, token, postData) {
  return new Promise((resolve, reject) => {
    const payload = postData ? JSON.stringify(postData) : null;
    const req = https.request(
      {
        hostname: 'api.github.com',
        path: pathName,
        method,
        headers: {
          'User-Agent': 'NodeJS',
          Authorization: `token ${token}`,
          Accept: 'application/vnd.github.v3+json',
          ...(payload
            ? {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(payload),
              }
            : {}),
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, data: data ? JSON.parse(data) : null });
          } catch {
            resolve({ status: res.statusCode, raw: data });
          }
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

async function main() {
  console.log('[1/6] Retrieving GitHub credentials from git-credential-manager...');
  const creds = execSync('git credential fill', {
    input: 'protocol=https\nhost=github.com\n\n',
  }).toString();
  const tokenMatch = creds.match(/password=(.+)/);
  if (!tokenMatch) {
    console.error('Could not retrieve GitHub token from git credentials.');
    process.exit(1);
  }
  const token = tokenMatch[1].trim();
  console.log(`[1/6] Retrieved GitHub credentials for user: ${repoOwner}`);

  console.log(`[2/6] Checking repository ${repoOwner}/${repoName}...`);
  const checkRes = await requestGitHub(`/repos/${repoOwner}/${repoName}`, 'GET', token);
  if (checkRes.status === 404) {
    console.log(`Creating public repository: ${repoName}...`);
    const createRes = await requestGitHub('/user/repos', 'POST', token, {
      name: repoName,
      description:
        '《计量经济学》期末复习控制台：全书速记、作业与 EViews 10 读表专题、6 大题型专项、100 分全真模考与全本高清讲义 (React 18 + Vite + TypeScript + KaTeX)',
      homepage: `https://${repoOwner.toLowerCase()}.github.io/${repoName}/`,
      private: false,
      has_issues: true,
      has_projects: true,
      has_wiki: false,
    });
    if (createRes.status === 201) {
      console.log(`Created repository: ${createRes.data.html_url}`);
    } else {
      console.error(`Failed to create repository (status ${createRes.status}):`, createRes.data || createRes.raw);
      process.exit(1);
    }
  } else if (checkRes.status === 200) {
    console.log(`Repository ${repoOwner}/${repoName} already exists.`);
  } else {
    console.error(`Warning checking repository (status ${checkRes.status}):`, checkRes.data || checkRes.raw);
  }

  console.log('[3/6] Initializing git & committing source code...');
  const gitDir = path.join(rootDir, '.git');
  if (!fs.existsSync(gitDir)) {
    execSync('git init -b main', { cwd: rootDir, stdio: 'inherit' });
  } else {
    execSync('git checkout -B main', { cwd: rootDir, stdio: 'inherit' });
  }

  try {
    execSync('git config user.name', { cwd: rootDir });
  } catch {
    execSync(`git config user.name "${repoOwner}"`, { cwd: rootDir });
    execSync(`git config user.email "coolzs77@users.noreply.github.com"`, { cwd: rootDir });
  }

  const authOriginUrl = `https://${token}@github.com/${repoOwner}/${repoName}.git`;
  const cleanOriginUrl = `https://github.com/${repoOwner}/${repoName}.git`;

  try {
    execSync(`git remote set-url origin "${authOriginUrl}"`, { cwd: rootDir, stdio: 'ignore' });
  } catch {
    execSync(`git remote add origin "${authOriginUrl}"`, { cwd: rootDir, stdio: 'ignore' });
  }

  execSync('git add -A', { cwd: rootDir, stdio: 'inherit' });
  try {
    execSync('git commit -m "feat: econometrics study console & integrated handbook"', {
      cwd: rootDir,
      stdio: 'inherit',
    });
  } catch {
    console.log('No new changes to commit to main branch.');
  }

  execSync('git push -u origin main -f', { cwd: rootDir, stdio: 'inherit' });
  console.log('[3/6] Pushed main branch.');

  console.log('[4/6] Building production bundle...');
  execSync('node ./node_modules/vite/bin/vite.js build', { cwd: rootDir, stdio: 'inherit' });

  const handbookDist = path.join(distDir, 'handbook', 'index.html');
  if (!fs.existsSync(handbookDist)) {
    console.error(`Missing built handbook asset: ${handbookDist}`);
    process.exit(1);
  }
  fs.writeFileSync(path.join(distDir, '.nojekyll'), '');
  console.log('[4/6] Verified dist/handbook/index.html and created .nojekyll.');

  console.log('[5/6] Deploying dist/ to origin/gh-pages...');
  const tempIndex = path.join(rootDir, '.git', 'gh-pages-deploy.index');
  const distGit = path.join(distDir, '.git');
  try {
    if (fs.existsSync(distGit)) fs.rmSync(distGit, { recursive: true, force: true });
    if (fs.existsSync(tempIndex)) fs.rmSync(tempIndex, { force: true });

    let hasRemoteBranch = false;
    try {
      execSync('git fetch origin +gh-pages:refs/remotes/origin/gh-pages --depth=1', {
        cwd: rootDir,
        stdio: 'ignore',
      });
      hasRemoteBranch = true;
    } catch {
      console.log('Remote gh-pages not found, creating initial commit...');
    }

    const gitEnv = { ...process.env, GIT_INDEX_FILE: tempIndex };
    execSync(`git --git-dir="${gitDir}" --work-tree="${distDir}" add -A`, {
      cwd: rootDir,
      env: gitEnv,
      stdio: 'inherit',
    });
    const treeSha = execSync(`git --git-dir="${gitDir}" write-tree`, {
      cwd: rootDir,
      env: gitEnv,
    })
      .toString()
      .trim();

    const parentArg = hasRemoteBranch ? '-p refs/remotes/origin/gh-pages' : '';
    const commitSha = execSync(
      `git --git-dir="${gitDir}" commit-tree ${treeSha} ${parentArg} -m "deploy: update production build on gh-pages"`,
      { cwd: rootDir, env: gitEnv }
    )
      .toString()
      .trim();

    execSync(`git push origin ${commitSha}:refs/heads/gh-pages -f`, {
      cwd: rootDir,
      stdio: 'inherit',
    });
    console.log('[5/6] Pushed origin/gh-pages.');
  } catch (e) {
    console.error('Error pushing to gh-pages:', e.message);
    process.exit(1);
  } finally {
    if (fs.existsSync(tempIndex)) fs.rmSync(tempIndex, { force: true });
    try {
      execSync(`git remote set-url origin "${cleanOriginUrl}"`, { cwd: rootDir, stdio: 'ignore' });
    } catch {}
  }

  console.log('[6/6] Verifying / enabling GitHub Pages...');
  try {
    const pagesStatus = await requestGitHub(`/repos/${repoOwner}/${repoName}/pages`, 'GET', token);
    if (pagesStatus.status === 404) {
      const enableRes = await requestGitHub(`/repos/${repoOwner}/${repoName}/pages`, 'POST', token, {
        source: { branch: 'gh-pages', path: '/' },
      });
      console.log(`GitHub Pages enable request status: ${enableRes.status}`);
    } else if (pagesStatus.status === 200) {
      console.log(`GitHub Pages is active: ${pagesStatus.data.html_url}`);
    }
  } catch (err) {
    console.log(`Note: GitHub Pages API check skipped (${err.message}).`);
  }

  const liveUrl = `https://${repoOwner.toLowerCase()}.github.io/${repoName}/`;
  console.log(`\n[DEPLOY SUCCESS]\nRepo: ${cleanOriginUrl}\nLive: ${liveUrl}`);
}

main().catch((err) => {
  console.error('Deployment script failed:', err);
  process.exit(1);
});
