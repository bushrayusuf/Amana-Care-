import { runLaunchCheck, type LaunchScope } from './launch-check.js';

function parseScope(argv: string[]): Exclude<LaunchScope, 'all'> {
  const arg = argv.find((a) => a.startsWith('--scope='));
  const value = arg?.split('=')[1];
  if (value === 'client' || value === 'server') {
    return value;
  }
  throw new Error('check-deploy-env requires --scope=client or --scope=server');
}

const scope = parseScope(process.argv.slice(2));
const isHostedBuild =
  process.env.NETLIFY === 'true' ||
  process.env.RENDER === 'true' ||
  process.env.CI === 'true';

const rawDeployEnv = process.env.DEPLOY_ENV?.trim();

if (isHostedBuild && rawDeployEnv !== 'production' && rawDeployEnv !== 'preview') {
  console.error(
    `\nBUILD BLOCKED: DEPLOY_ENV is missing or invalid ("${rawDeployEnv ?? ''}") on a hosted build.\n` +
      'Set DEPLOY_ENV=production for live production deploys or DEPLOY_ENV=preview for preview/branch deploys.\n',
  );
  process.exit(1);
}

const deployEnv: 'production' | 'preview' =
  rawDeployEnv === 'production' ? 'production' : 'preview';

console.log(`[deploy-gate] scope=${scope} DEPLOY_ENV=${deployEnv} hosted=${isHostedBuild}`);

if (deployEnv === 'production') {
  const result = runLaunchCheck(scope);
  if (!result.ok) {
    console.error(
      `\nPRODUCTION BUILD BLOCKED (scope: ${scope}) — launch:check failed with ${result.errors.length} issue(s):\n`,
    );
    result.errors.forEach((err, idx) => {
      console.error(`  ${idx + 1}. ${err}`);
    });
    console.error('');
    process.exit(1);
  }
  console.log(`[deploy-gate] Production launch check passed for ${scope}.`);
}
