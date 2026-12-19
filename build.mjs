import {lstatSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
const packages = [];
const permissions=JSON.parse(readFileSync('permissions.json','utf8'));
for (const dir of readdirSync('plugins').sort()) {
  const root = join('plugins',dir);
  if(!lstatSync(root).isDirectory() || readdirSync(root).some(n=>!['yap.plugin.json','index.js'].includes(n)||!lstatSync(join(root,n)).isFile())) throw Error(dir);
  const manifest = JSON.parse(readFileSync(join(root,'yap.plugin.json'),'utf8'));
  if (!/^[a-z0-9.-]+$/.test(manifest.id) || manifest.id !== dir || !Array.isArray(manifest.permissions)
    || (manifest.entry && manifest.entry !== 'index.js')) throw new Error(dir);
  if(!/^\d+\.\d+\.\d+$/.test(manifest.version) || !/^\^?1\.\d+\.\d+$/.test(manifest.apiVersion)
    || manifest.permissions.some(k=>!Object.hasOwn(permissions,k)) || !manifest.name || !manifest.author
    || (!manifest.entry && !manifest.theme)) throw Error(dir);
  const code = manifest.entry ? readFileSync(join(root,'index.js'),'utf8') : '';
  if (Buffer.byteLength(code) > 524288) throw new Error('Package too large');
  if (code) new Function(code);
  packages.push({manifest,code});
}
const {revision,revoked}=JSON.parse(readFileSync('release.json','utf8'));
const payload=JSON.stringify({revision,revoked,packages});
writeFileSync('index.json',payload);
if (process.argv.includes('--publish')) writeFileSync('catalog.json', JSON.stringify({
  payload, signature:readFileSync('index.json.sig','utf8').trim()
}));
