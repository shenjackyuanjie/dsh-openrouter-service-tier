import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cp, mkdir, mkdtemp, readFile, writeFile, readdir, realpath } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// 各版本使用同一插件候选 tarball、官方宿主包、匹配补丁和独立依赖树。
// 只写入被忽略的 .cache 目录，不修改开发依赖、profile 或真实上游。
const project = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(await readFile(path.join(project, 'package.json'), 'utf8'));
const supported = [
  '0.3.0-alpha.1',
  '0.3.0-rc.1',
  '0.3.0-rc.2',
  '0.3.0-rc.3',
  '0.3.0-rc.4',
  '0.3.0-rc.5',
  '0.4.0-alpha.1',
  '0.4.0-alpha.2',
  '0.4.0-alpha.3',
  '0.4.0-rc.1',
  '0.4.0-rc.2',
  '0.4.1-alpha.1',
  '0.4.1-alpha.2',
];
const args = process.argv.slice(2);
const versions = args.length ? args : supported;
assert.ok(
  versions.every((v) => supported.includes(v)),
  '仅支持 ' + supported.join('、'),
);
const series04 = '>=0.4.0-0 <=0.4.0 || 0.4.1-alpha.1 || 0.4.1-alpha.2';
assert.equal(
  manifest.engines.dsh,
  [...supported.filter((v) => v.startsWith('0.3.')), series04].join(' || '),
);
// 已发布的 0.4.0 补丁内容相同，保留旧路径，整个范围共用一份。
const patchVersion = (v) =>
  v.startsWith('0.4.0-rc.') || v.startsWith('0.4.1-alpha.') ? '0.4.0-rc.1' : v;
for (const [name, range] of Object.entries(manifest.peerDependencies)) {
  if (name.startsWith('@deepseek-ai/dsh-')) assert.equal(range, manifest.engines.dsh, name);
}

const rcBase = {
  '@deepseek-ai/cordis': '4.2.0',
  '@deepseek-ai/cordis-plugin-loader': '1.2.0',
  '@deepseek-ai/cordis-plugin-group': '1.2.0',
  '@deepseek-ai/cordis-plugin-include': '1.2.0',
  '@deepseek-ai/schemastery': '3.20.0',
  '@earendil-works/pi-ai': '1.9.0',
  'js-yaml': '4.3.2',
};
const alphaBase = {
  ...rcBase,
  '@deepseek-ai/cordis': '4.2.0-alpha.4',
  '@deepseek-ai/cordis-plugin-loader': '1.2.0-alpha.4',
  '@deepseek-ai/cordis-plugin-group': '1.2.0-alpha.4',
  '@deepseek-ai/cordis-plugin-include': '1.2.0-alpha.4',
  '@deepseek-ai/schemastery': '3.20.0-alpha.4',
};
const currentRcBase = {
  ...rcBase,
  '@deepseek-ai/cordis': '4.2.1',
  '@deepseek-ai/cordis-plugin-loader': '1.2.1',
  '@deepseek-ai/cordis-plugin-group': '1.2.1',
  '@deepseek-ai/cordis-plugin-include': '1.2.1',
  '@deepseek-ai/schemastery': '3.20.1',
};
const alpha04Base = {
  ...rcBase,
  '@deepseek-ai/cordis': '4.2.2-alpha.3',
  '@deepseek-ai/cordis-plugin-loader': '1.2.2-alpha.3',
  '@deepseek-ai/cordis-plugin-group': '1.2.2-alpha.3',
  '@deepseek-ai/cordis-plugin-include': '1.2.2-alpha.3',
  '@deepseek-ai/schemastery': '3.20.2-alpha.3',
  '@earendil-works/pi-ai': '1.11.0',
};
const alpha043Base = {
  ...alpha04Base,
  '@deepseek-ai/cordis': '4.2.2-alpha.4',
  '@deepseek-ai/cordis-plugin-loader': '1.2.2-alpha.4',
  '@deepseek-ai/cordis-plugin-group': '1.2.2-alpha.4',
  '@deepseek-ai/cordis-plugin-include': '1.2.2-alpha.4',
  '@deepseek-ai/schemastery': '3.20.2-alpha.4',
};
const rc04Base = {
  ...alpha043Base,
  '@deepseek-ai/cordis': '4.3.0',
  '@deepseek-ai/cordis-plugin-loader': '1.3.0',
  '@deepseek-ai/cordis-plugin-group': '1.3.0',
  '@deepseek-ai/cordis-plugin-include': '1.3.0',
  '@deepseek-ai/schemastery': '3.21.0',
};
const alpha041Base = {
  ...rc04Base,
  '@deepseek-ai/cordis': '4.3.1-alpha.1',
  '@deepseek-ai/cordis-plugin-loader': '1.3.1-alpha.1',
  '@deepseek-ai/cordis-plugin-group': '1.3.1-alpha.1',
  '@deepseek-ai/cordis-plugin-include': '1.3.1-alpha.1',
  '@deepseek-ai/schemastery': '3.21.1-alpha.1',
  '@earendil-works/pi-ai': '1.12.0',
};
const alpha0412Base = {
  ...alpha041Base,
  '@deepseek-ai/cordis': '4.3.1-alpha.3',
  '@deepseek-ai/cordis-plugin-loader': '1.3.1-alpha.3',
  '@deepseek-ai/cordis-plugin-group': '1.3.1-alpha.3',
  '@deepseek-ai/cordis-plugin-include': '1.3.1-alpha.3',
  '@deepseek-ai/schemastery': '3.21.1-alpha.3',
};
function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, command + ' ' + args.join(' '));
}
const matrix = path.join(project, '.cache', 'matrix-030');
await mkdir(matrix, { recursive: true });
const extraction = await mkdtemp(path.join(matrix, 'pack-'));
const packed = path.join(extraction, 'package');
run('npm', ['pack', '--pack-destination', '.cache/matrix-030'], project);
const packName =
  manifest.name.replace(/^@/, '').replace('/', '-') + '-' + manifest.version + '.tgz';
run('tar', ['-xf', packName, '-C', path.basename(extraction)], matrix);
assert.deepEqual(JSON.parse(await readFile(path.join(packed, 'package.json'), 'utf8')), manifest);
assert.deepEqual(
  (await readdir(path.join(packed, 'patches'))).sort(),
  [
    'README.md',
    ...new Set(supported.map((v) => `@deepseek-ai__dsh-llm-pi-ai@${patchVersion(v)}.patch`)),
  ].sort(),
  '归档保留旧版补丁路径，新版共用 RC1 补丁',
);
for (const version of versions) {
  const base =
    version === '0.4.1-alpha.2'
      ? alpha0412Base
      : version === '0.4.1-alpha.1'
        ? alpha041Base
        : ['0.4.0-rc.1', '0.4.0-rc.2'].includes(version)
          ? rc04Base
          : version === '0.4.0-alpha.3'
            ? alpha043Base
            : ['0.4.0-alpha.1', '0.4.0-alpha.2'].includes(version)
              ? alpha04Base
              : ['0.3.0-rc.3', '0.3.0-rc.4', '0.3.0-rc.5'].includes(version)
                ? currentRcBase
                : version === '0.3.0-alpha.1'
                  ? alphaBase
                  : rcBase;
  const target = path.join(matrix, version);
  await mkdir(target, { recursive: true });
  for (const file of manifest.files) {
    await cp(path.join(packed, file), path.join(target, file), { recursive: true });
  }
  await cp(path.join(project, 'test'), path.join(target, 'test'), { recursive: true });
  const dependencies = { ...base };
  for (const name of [
    'app-boot',
    'commands',
    'credentials',
    'llm',
    'llm-pi-ai',
    'settings',
    'tools',
  ]) {
    dependencies['@deepseek-ai/dsh-' + name] = version;
  }
  const patch = 'patches/@deepseek-ai__dsh-llm-pi-ai@' + patchVersion(version) + '.patch';
  await writeFile(
    path.join(target, 'package.json'),
    JSON.stringify({ ...manifest, scripts: {}, devDependencies: {}, dependencies }, null, 2) + '\n',
  );
  await writeFile(
    path.join(target, 'pnpm-workspace.yaml'),
    'packages: []\npatchedDependencies:\n  "@deepseek-ai/dsh-llm-pi-ai@' +
      (version.startsWith('0.4.') ? series04 : version) +
      '": ' +
      patch +
      '\noverrides:\n' +
      Object.entries(base)
        .filter(([name]) => name !== 'js-yaml')
        .map(([name, v]) => '  "' + name + '": "' + v + '"')
        .join('\n') +
      '\n',
  );
  const metadataResponse = await fetch(
    'https://registry.npmjs.org/@deepseek-ai%2fdsh-llm-pi-ai/' + version,
  );
  assert.ok(metadataResponse.ok, '官方 npm 元数据下载失败：' + metadataResponse.status);
  const metadata = await metadataResponse.json();
  assert.equal(metadata.version, version);
  const tarballResponse = await fetch(metadata.dist.tarball);
  assert.ok(tarballResponse.ok, '官方 npm tarball 下载失败：' + tarballResponse.status);
  const tarball = Buffer.from(await tarballResponse.arrayBuffer());
  assert.equal(createHash('sha1').update(tarball).digest('hex'), metadata.dist.shasum);
  assert.equal(
    'sha512-' + createHash('sha512').update(tarball).digest('base64'),
    metadata.dist.integrity,
  );
  await writeFile(path.join(target, 'official.json'), JSON.stringify(metadata.dist, null, 2));
  await writeFile(path.join(target, 'official.tgz'), tarball);
  const pristine = path.join(target, 'pristine');
  await mkdir(pristine, { recursive: true });
  run('tar', ['-xf', 'official.tgz', '-C', 'pristine'], target);
  run(
    'git',
    [
      'apply',
      '--check',
      '--verbose',
      '--directory=' + path.relative(project, path.join(pristine, 'package')).replaceAll('\\', '/'),
      path.join(target, patch),
    ],
    project,
  );
  run('pnpm', ['install', '--ignore-scripts', '--registry=https://registry.npmjs.org'], target);
  run('pnpm', ['peers', 'check'], target);
  for (const [name, expected] of Object.entries(dependencies)) {
    const installed = JSON.parse(
      await readFile(path.join(target, 'node_modules', name, 'package.json'), 'utf8'),
    );
    assert.equal(installed.version, expected, name);
    assert.ok(
      (await realpath(path.join(target, 'node_modules', name))).startsWith(target),
      '依赖必须来自隔离目录',
    );
  }
  assert.deepEqual(
    await readFile(path.join(target, 'lib/index.js')),
    await readFile(path.join(project, 'lib/index.js')),
  );
  const native = await readFile(
    path.join(target, 'node_modules/@deepseek-ai/dsh-llm-pi-ai/lib/index.js'),
    'utf8',
  );
  assert.ok(native.includes('OPENROUTER_SERVICE_TIERS'), '档位补丁必须生效');
  const stream = native.indexOf('snapshot.models.streamSimple(model, context, {');
  const payloadHook = native.indexOf('...serviceTier === void 0 ? {} : { onPayload:');
  assert.ok(stream >= 0 && stream < payloadHook, '档位 hook 必须位于 streamSimple 选项内');
  const binding = native.indexOf('const { context, digest } = bindThinkingToPrefix(');
  assert.ok(binding >= 0 && binding < stream, version + ' 的 thinking 前缀绑定必须先于档位注入');
  assert.ok(
    native.includes('model.contextWindow, options.signal, model.id, digest, () => lastResponse)'),
    version + ' 必须把 prefix digest 和原生 onResponse 结果传给流式转换',
  );
  const resolveHost = createRequire(path.join(target, 'package.json'));
  const { evaluatePluginCompatibility, getDshRuntimeVersion } = await import(
    pathToFileURL(resolveHost.resolve('@deepseek-ai/dsh-app-boot'))
  );
  assert.equal(getDshRuntimeVersion(), version);
  assert.equal(evaluatePluginCompatibility(manifest), undefined, version + ' 必须通过宿主检查');
  for (const supportedVersion of [
    ...supported,
    '0.4.0-alpha.4',
    '0.4.0-rc.3',
    '0.4.0-rc.99',
    '0.4.0',
  ]) {
    assert.equal(evaluatePluginCompatibility(manifest, {}, supportedVersion), undefined);
  }
  for (const unsupported of [
    '0.2.1',
    '0.2.2-rc.5',
    '0.2.3-alpha.4',
    '0.2.9',
    '0.3.0-alpha.2',
    '0.3.0',
    '0.4.1-alpha.1.1',
    '0.4.1-alpha.2.1',
    '0.4.1-alpha.3',
    '0.4.1-rc.1',
    '0.4.1',
    '0.4.2',
  ]) {
    assert.equal(
      evaluatePluginCompatibility(manifest, {}, unsupported)?.exempted,
      false,
      unsupported + ' 不受支持，不应通过宿主检查',
    );
  }
  const tests = (await readdir(path.join(target, 'test')))
    .filter((file) => file.endsWith('.test.mjs'))
    .map((file) => 'test/' + file);
  console.log(
    '\n验证宿主 ' +
      version +
      '，pi-ai ' +
      base['@earendil-works/pi-ai'] +
      '，当前插件 ' +
      manifest.version,
  );
  run('node', ['--test', '--test-isolation=none', ...tests], target);
}
