const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const create = require('./glue.cjs');

const wasmBinary = readFileSync(join(__dirname, 'piper_phonemize.wasm'));
const file = readFileSync(join(__dirname, 'piper_phonemize.data'));
const data = file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength);

exports.phonemize = async (text) => {
  let out = '';
  // A fresh module each time: the program exits after one run.
  const m = await create({
    wasmBinary,
    getPreloadedPackage: () => data,
    locateFile: (name) => name,
    print: (line) => (out ||= line),
    printErr: () => undefined,
  });
  m.callMain(['-l', 'de', '--input', JSON.stringify([{ text }]), '--espeak_data', '/espeak-ng-data']);
  if (!out) throw new Error('no phonemes');
  return JSON.parse(out).phoneme_ids;
};
