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
  '0.2.2-rc.1',
  '0.2.2-rc.2',
  '0.2.2-rc.3',
  '0.2.2-rc.4',
  '0.2.2-rc.5',
  '0.2.3-alpha.1',
  '0.2.3-alpha.2',
  '0.2.3-alpha.3',
  '0.2.3-alpha.4',
  '0.3.0-alpha.1',
  '0.3.0-rc.1',
  '0.3.0-rc.2',
];
const args = process.argv.slice(2);
// alpha.1 的官方 npm 依赖无法启动；显式传版本可复现上游故障。
const versions = args.length ? args : supported.filter((v) => v !== '0.2.3-alpha.1');
assert.ok(
  versions.every((v) => supported.includes(v)),
  '仅支持 ' + supported.join('、'),
);
const rcBase = {
  '@deepseek-ai/cordis': '4.1.0',
  '@deepseek-ai/cordis-plugin-loader': '1.1.0',
  '@deepseek-ai/cordis-plugin-group': '1.1.0',
  '@deepseek-ai/cordis-plugin-include': '1.1.0',
  '@deepseek-ai/schemastery': '3.19.0',
  '@earendil-works/pi-ai': '1.3.0',
  'js-yaml': '4.3.2',
};
const alpha2Base = {
  ...rcBase,
  '@deepseek-ai/cordis': '4.2.0-alpha.1',
  '@deepseek-ai/cordis-plugin-loader': '1.2.0-alpha.1',
  '@deepseek-ai/cordis-plugin-group': '1.2.0-alpha.1',
  '@deepseek-ai/cordis-plugin-include': '1.2.0-alpha.1',
  '@deepseek-ai/schemastery': '3.20.0-alpha.1',
};
const alpha3Base = {
  ...rcBase,
  '@deepseek-ai/cordis': '4.2.0-alpha.2',
  '@deepseek-ai/cordis-plugin-loader': '1.2.0-alpha.2',
  '@deepseek-ai/cordis-plugin-group': '1.2.0-alpha.2',
  '@deepseek-ai/cordis-plugin-include': '1.2.0-alpha.2',
  '@deepseek-ai/schemastery': '3.20.0-alpha.2',
  '@earendil-works/pi-ai': '1.6.0',
};
const alpha4Base = {
  ...rcBase,
  '@deepseek-ai/cordis': '4.2.0-alpha.3',
  '@deepseek-ai/cordis-plugin-loader': '1.2.0-alpha.3',
  '@deepseek-ai/cordis-plugin-group': '1.2.0-alpha.3',
  '@deepseek-ai/cordis-plugin-include': '1.2.0-alpha.3',
  '@deepseek-ai/schemastery': '3.20.0-alpha.3',
  '@earendil-works/pi-ai': '1.8.0',
};
const rc0300Base = {
  ...rcBase,
  '@deepseek-ai/cordis': '4.2.0',
  '@deepseek-ai/cordis-plugin-loader': '1.2.0',
  '@deepseek-ai/cordis-plugin-group': '1.2.0',
  '@deepseek-ai/cordis-plugin-include': '1.2.0',
  '@deepseek-ai/schemastery': '3.20.0',
  '@earendil-works/pi-ai': '1.9.0',
};
const alpha0301Base = {
  ...rcBase,
  '@deepseek-ai/cordis': '4.2.0-alpha.4',
  '@deepseek-ai/cordis-plugin-loader': '1.2.0-alpha.4',
  '@deepseek-ai/cordis-plugin-group': '1.2.0-alpha.4',
  '@deepseek-ai/cordis-plugin-include': '1.2.0-alpha.4',
  '@deepseek-ai/schemastery': '3.20.0-alpha.4',
  '@earendil-works/pi-ai': '1.9.0',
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
const matrix = path.join(project, '.cache', 'matrix-022');
await mkdir(matrix, { recursive: true });
const extraction = await mkdtemp(path.join(matrix, 'pack-'));
const packed = path.join(extraction, 'package');
run('npm', ['pack', '--pack-destination', '.cache/matrix-022'], project);
const packName =
  manifest.name.replace(/^@/, '').replace('/', '-') + '-' + manifest.version + '.tgz';
run('tar', ['-xf', packName, '-C', path.basename(extraction)], matrix);
assert.deepEqual(JSON.parse(await readFile(path.join(packed, 'package.json'), 'utf8')), manifest);
assert.deepEqual(
  (await readdir(path.join(packed, 'patches'))).sort(),
  ['README.md', ...supported.map((v) => `@deepseek-ai__dsh-llm-pi-ai@${v}.patch`)].sort(),
  '归档只应包含当前宿主精确版本的补丁',
);
for (const version of versions) {
  const base =
    version === '0.3.0-rc.1' || version === '0.3.0-rc.2'
      ? rc0300Base
      : version === '0.3.0-alpha.1'
        ? alpha0301Base
        : version === '0.2.3-alpha.4'
          ? alpha4Base
          : version === '0.2.3-alpha.3'
            ? alpha3Base
            : version === '0.2.3-alpha.2'
              ? alpha2Base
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
  const patch = 'patches/@deepseek-ai__dsh-llm-pi-ai@' + version + '.patch';
  await writeFile(
    path.join(target, 'package.json'),
    JSON.stringify({ ...manifest, scripts: {}, devDependencies: {}, dependencies }, null, 2) + '\n',
  );
  await writeFile(
    path.join(target, 'pnpm-workspace.yaml'),
    'packages: []\npatchedDependencies:\n  "@deepseek-ai/dsh-llm-pi-ai@' +
      version +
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
  if (version !== '0.2.2-rc.1') {
    const binding = native.indexOf('const { context, digest } = bindThinkingToPrefix(');
    assert.ok(binding >= 0 && binding < stream, version + ' 的 thinking 前缀绑定必须先于档位注入');
    const streamArgsTail =
      version === '0.2.3-alpha.4' ||
      version === '0.3.0-alpha.1' ||
      version === '0.3.0-rc.1' ||
      version === '0.3.0-rc.2'
        ? 'model.contextWindow, options.signal, model.id, digest, () => lastResponse)'
        : 'model.contextWindow, options.signal, model.id, digest)';
    assert.ok(native.includes(streamArgsTail), version + ' 必须把 prefix digest 传给流式转换');
  }
  assert.equal(
    native.includes('bindThinkingToPrefix'),
    version !== '0.2.2-rc.1',
    'rc.2 至 rc.5 与 alpha.1 至 alpha.4 必须保留 thinking 前缀绑定，rc.1 不含该函数',
  );
  const resolveHost = createRequire(path.join(target, 'package.json'));
  const { evaluatePluginCompatibility, getDshRuntimeVersion } = await import(
    pathToFileURL(resolveHost.resolve('@deepseek-ai/dsh-app-boot'))
  );
  assert.equal(getDshRuntimeVersion(), version);
  assert.equal(evaluatePluginCompatibility(manifest), undefined, version + ' 必须通过宿主检查');
  for (const alpha of [
    '0.2.3-alpha.1',
    '0.2.3-alpha.2',
    '0.2.3-alpha.3',
    '0.2.3-alpha.4',
    '0.3.0-alpha.1',
    '0.3.0-rc.1',
    '0.3.0-rc.2',
  ]) {
    assert.equal(evaluatePluginCompatibility(manifest, {}, alpha), undefined);
  }
  for (const unsupported of [
    '0.2.1-rc.2',
    '0.2.1-rc.3',
    '0.2.1-rc.4',
    '0.2.1-rc.5',
    '0.2.1',
    '0.2.2-rc.6',
    '0.2.2',
    '0.2.3-alpha.5',
    '0.2.3',
    '0.3.0-alpha.2',
    '0.3.0-rc.3',
    '0.3.0',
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
