#!/usr/bin/env node
/**
 * Mide duraciones de MP3 y sincroniza src/data/staticNarration.json.
 *
 * Uso:
 *   node scripts/audio-duraciones.mjs            # audita las 6 paradas nuevas de Chiloé
 *   node scripts/audio-duraciones.mjs --all      # audita todas las entradas del JSON
 *   node scripts/audio-duraciones.mjs --write    # agrega/actualiza las 6 paradas medidas
 *
 * No requiere dependencias externas ni ffmpeg: lee las cabeceras MPEG del archivo.
 * El modo --write conserva el orden del JSON y su indentación de 2 espacios.
 */

import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const AUDIO_DIR = join(ROOT, 'public', 'audio', 'narraciones');
const JSON_PATH = join(ROOT, 'src', 'data', 'staticNarration.json');
const IZI_MAX_BYTES = 50 * 1024 * 1024;

// El piloto de Los Muermos usa un archivo editorial distinto al de su id.
const FILE_OVERRIDES = {
  'stop-muermos-4': 'stop-muermos-4-editorial.mp3',
};

const TARGET_STOPS = [
  'stop-chiloe-1',
  'stop-chiloe-2',
  'stop-chiloe-mercado-castro',
  'stop-chiloe-curanto-nercon',
  'stop-chiloe-3',
  'stop-chiloe-cocinerias-dalcahue',
  'stop-chiloe-achao-mesa',
  'stop-chiloe-papa-nativa',
  'stop-chiloe-chonchi-sabores',
];

const BITRATES = {
  '1-1': [0, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448],
  '1-2': [0, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384],
  '1-3': [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320],
  '2-1': [0, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256],
  '2-2': [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160],
  '2-3': [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160],
};

const SAMPLE_RATES = {
  1: [44100, 48000, 32000], // MPEG 1
  2: [22050, 24000, 16000], // MPEG 2
  0: [11025, 12000, 8000], // MPEG 2.5
};

/** Devuelve la duración en segundos leyendo frame por frame (CBR y VBR). */
function readMp3Duration(buffer) {
  let offset = 0;

  // Saltar etiqueta ID3v2 si existe.
  if (buffer.length > 10 && buffer.toString('latin1', 0, 3) === 'ID3') {
    const size =
      ((buffer[6] & 0x7f) << 21) |
      ((buffer[7] & 0x7f) << 14) |
      ((buffer[8] & 0x7f) << 7) |
      (buffer[9] & 0x7f);
    const footer = (buffer[5] & 0x10) !== 0 ? 10 : 0;
    offset = 10 + size + footer;
  }

  let seconds = 0;
  let frames = 0;

  while (offset + 4 <= buffer.length) {
    if (buffer[offset] !== 0xff || (buffer[offset + 1] & 0xe0) !== 0xe0) {
      offset += 1;
      continue;
    }

    const versionBits = (buffer[offset + 1] >> 3) & 0x03;
    const layerBits = (buffer[offset + 1] >> 1) & 0x03;
    const bitrateIndex = (buffer[offset + 2] >> 4) & 0x0f;
    const sampleRateIndex = (buffer[offset + 2] >> 2) & 0x03;
    const padding = (buffer[offset + 2] >> 1) & 0x01;

    const version = versionBits === 3 ? 1 : versionBits === 2 ? 2 : versionBits === 0 ? 0 : null;
    const layer = layerBits === 3 ? 1 : layerBits === 2 ? 2 : layerBits === 1 ? 3 : null;

    if (
      version === null ||
      layer === null ||
      bitrateIndex === 0 ||
      bitrateIndex === 15 ||
      sampleRateIndex === 3
    ) {
      offset += 1;
      continue;
    }

    const table = BITRATES[`${version === 1 ? 1 : 2}-${layer}`];
    const bitrate = table[bitrateIndex] * 1000;
    const sampleRate = SAMPLE_RATES[version][sampleRateIndex];
    const samplesPerFrame = layer === 1 ? 384 : layer === 2 ? 1152 : version === 1 ? 1152 : 576;

    const frameLength =
      layer === 1
        ? (Math.floor((12 * bitrate) / sampleRate) + padding) * 4
        : Math.floor((samplesPerFrame / 8) * (bitrate / sampleRate)) + padding;

    if (!Number.isFinite(frameLength) || frameLength <= 0) {
      offset += 1;
      continue;
    }

    seconds += samplesPerFrame / sampleRate;
    frames += 1;
    offset += frameLength;
  }

  return { seconds, frames };
}

function fmt(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function pad(value, width) {
  return String(value).padEnd(width);
}

function main() {
  const args = new Set(process.argv.slice(2));
  const write = args.has('--write');
  const all = args.has('--all');

  if (!existsSync(JSON_PATH)) {
    console.error(`No existe ${JSON_PATH}`);
    process.exit(1);
  }

  const narration = JSON.parse(readFileSync(JSON_PATH, 'utf8'));
  const ids = all ? Object.keys(narration) : TARGET_STOPS;

  const rows = [];
  let missing = 0;
  let measuredCount = 0;
  let drift = 0;

  for (const id of ids) {
    const file = join(AUDIO_DIR, FILE_OVERRIDES[id] ?? `${id}.mp3`);
    const expected = narration[id];

    if (!existsSync(file)) {
      if (!all) {
        rows.push({ id, state: 'FALTA MP3', measured: null, expected, size: null });
        missing += 1;
      }
      continue;
    }

    const { size } = statSync(file);
    const { seconds } = readMp3Duration(readFileSync(file));
    measuredCount += 1;

    if (!Number.isFinite(seconds) || seconds <= 0) {
      rows.push({ id, state: 'ILEGIBLE', measured: null, expected, size });
      missing += 1;
      continue;
    }

    const duration = Math.round(seconds);
    const state =
      expected == null
        ? 'NUEVO'
        : Math.abs(expected - duration) <= 1
          ? 'OK'
          : `DIFIERE (${expected}s)`;

    if (expected != null && Math.abs(expected - duration) > 1) drift += 1;
    if (size > IZI_MAX_BYTES) state += ' >50MB';

    rows.push({ id, state, measured: duration, expected, size, raw: seconds });
  }

  console.log('');
  console.log('Parada'.padEnd(38), 'Estado'.padEnd(14), 'Dur.'.padEnd(7), 'JSON'.padEnd(6), 'MB');
  console.log('-'.repeat(78));
  for (const row of rows) {
    console.log(
      pad(row.id, 38),
      pad(row.state, 14),
      pad(row.measured == null ? '-' : `${row.measured}s`, 7),
      pad(row.expected == null ? '-' : `${row.expected}s`, 6),
      row.size == null ? '-' : (row.size / 1024 / 1024).toFixed(2),
    );
  }
  console.log('-'.repeat(78));
  console.log(
    `${measuredCount} archivo(s) medido(s), ${missing} faltante(s), ${drift} desfase(s) respecto del JSON.`,
  );

  if (!write) {
    if (missing > 0) {
      console.log('\nSiguiente paso: sube los MP3 a public/audio/narraciones/ y vuelve a ejecutar.');
      process.exit(1);
    }
    if (drift > 0) {
      console.log('\nSiguiente paso: node scripts/audio-duraciones.mjs --write');
      process.exit(1);
    }
    console.log('\nTodo en orden.');
    return;
  }

  let updated = 0;
  for (const row of rows) {
    if (row.measured == null) continue;
    if (narration[row.id] !== row.measured) {
      narration[row.id] = row.measured;
      updated += 1;
    }
  }

  // Reinsertar las claves nuevas al final, respetando el orden existente.
  writeFileSync(JSON_PATH, `${JSON.stringify(narration, null, 2)}\n`, 'utf8');
  console.log(`\nstaticNarration.json actualizado: ${updated} entrada(s).`);
  if (missing > 0) {
    console.log(`Atención: ${missing} parada(s) siguen sin MP3 y no se agregaron al JSON.`);
  }
}

main();
