import { cpSync, copyFileSync, existsSync, mkdtempSync, renameSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)));
const buildRoot = mkdtempSync(join(projectRoot, '.pages-build-'));
const sourceApiDir = join(buildRoot, 'src', 'app', 'api');
const disabledApiDir = join(buildRoot, 'src', 'app', '_api_disabled_for_pages');

try {
  cpSync(join(projectRoot, 'src'), join(buildRoot, 'src'), { recursive: true });
  if (existsSync(sourceApiDir)) {
    renameSync(sourceApiDir, disabledApiDir);
  }
  for (const file of ['package.json', 'package-lock.json', 'next.config.mjs', 'tsconfig.json']) {
    copyFileSync(join(projectRoot, file), join(buildRoot, file));
  }
  const nextEnv = join(projectRoot, 'next-env.d.ts');
  if (existsSync(nextEnv)) copyFileSync(nextEnv, join(buildRoot, 'next-env.d.ts'));
  const publicDir = join(projectRoot, 'public');
  if (existsSync(publicDir)) cpSync(publicDir, join(buildRoot, 'public'), { recursive: true });
  const env = { ...process.env, GITHUB_PAGES: 'true', NEXT_PUBLIC_STATIC_MODE: 'true' };
  const result = spawnSync(process.execPath, [join(projectRoot, 'node_modules', 'next', 'dist', 'bin', 'next'), 'build'], {
    cwd: buildRoot,
    env,
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exitCode = result.status ?? 1;
  else {
    const outputDir = join(projectRoot, 'out');
    rmSync(outputDir, { recursive: true, force: true });
    cpSync(join(buildRoot, 'out'), outputDir, { recursive: true });
  }
} finally {
  rmSync(buildRoot, { recursive: true, force: true });
}
