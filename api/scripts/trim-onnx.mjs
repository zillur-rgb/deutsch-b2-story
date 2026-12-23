// onnxruntime-node ships binaries for every platform (290 MB); serverless functions may only be 250 MB.
import { readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

try {
  const bin = join(import.meta.dirname, '../node_modules/onnxruntime-node/bin');
  for (const napi of readdirSync(bin))
    for (const os of readdirSync(join(bin, napi)))
      for (const arch of readdirSync(join(bin, napi, os)))
        if (os !== process.platform || arch !== process.arch)
          rmSync(join(bin, napi, os, arch), { recursive: true, force: true });
} catch {
  /* not installed: nothing to trim */
}
