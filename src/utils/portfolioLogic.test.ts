import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppContactUrl,
  computeScrollProgress,
  filterByCategory,
  formatAudioTime,
  isSupportedAudioUploadFile,
  isValidAudioSource,
  isValidYouTubeVideoId,
  resolveTrackAudio,
  validateContactForm,
  wrapIndex,
} from './portfolioLogic';

test('formatAudioTime formats seconds cleanly with leading zero', () => {
  assert.equal(formatAudioTime(0), '0:00');
  assert.equal(formatAudioTime(9), '0:09');
  assert.equal(formatAudioTime(65), '1:05');
  assert.equal(formatAudioTime(-4), '0:00');
  assert.equal(formatAudioTime(Number.NaN), '0:00');
});

test('computeScrollProgress clamps between 0 and 1', () => {
  assert.equal(computeScrollProgress(0, 2000, 1000), 0);
  assert.equal(computeScrollProgress(500, 2000, 1000), 0.5);
  assert.equal(computeScrollProgress(1200, 2000, 1000), 1);
  assert.equal(computeScrollProgress(100, 800, 1000), 0);
});

test('wrapIndex cycles forward and backward across collection bounds', () => {
  assert.equal(wrapIndex(0, -1, 6), 5);
  assert.equal(wrapIndex(5, 1, 6), 0);
  assert.equal(wrapIndex(2, 1, 6), 3);
  assert.equal(wrapIndex(0, 1, 0), 0);
});

test('filterByCategory returns all or matching items', () => {
  const sample = [
    { id: '1', category: 'Portraits' },
    { id: '2', category: 'Music & Artwork' },
    { id: '3', category: 'Portraits' },
  ];
  assert.equal(filterByCategory(sample, 'All').length, 3);
  assert.equal(filterByCategory(sample, 'Portraits').length, 2);
  assert.equal(filterByCategory(sample, 'Podcast & Studio').length, 0);
});

test('validateContactForm catches invalid fields and accepts valid input', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Kasun Perera',
    email: 'kasun@example.com',
    subject: 'Music Collaboration Inquiry',
    message: 'Hello Ashen, reaching out regarding an upcoming acoustic live session.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('isValidAudioSource validates authentic audio extensions and blob URLs only', () => {
  assert.equal(isValidAudioSource(null), false);
  assert.equal(isValidAudioSource(''), false);
  assert.equal(isValidAudioSource('/assets/audio/juice.mp3'), true);
  assert.equal(isValidAudioSource('/assets/audio/yawe-dase.wav?v=1'), true);
  assert.equal(isValidAudioSource('blob:http://localhost:3000/1234-5678'), true);
  assert.equal(isValidAudioSource('/assets/aistudio/image.png'), false);
  assert.equal(isValidAudioSource('data:audio/wav;base64,AAA'), false);
});

test('resolveTrackAudio isolates audio sources strictly by track id without cross-track bleed', () => {
  const attached = { juice: 'blob:http://localhost:3000/juice-master' };
  const juice = resolveTrackAudio({ id: 'juice', audioUrl: null }, attached);
  const yaweDase = resolveTrackAudio({ id: 'yawe-dase', audioUrl: null }, attached);
  const staticTrack = resolveTrackAudio(
    { id: 'chukiriya', audioUrl: '/assets/audio/chukiriya.mp3#t=0' },
    attached,
  );

  assert.equal(juice.available, true);
  assert.equal(juice.src, 'blob:http://localhost:3000/juice-master');
  assert.equal(yaweDase.available, false);
  assert.equal(yaweDase.src, null);
  assert.equal(staticTrack.available, true);
  assert.equal(staticTrack.src, '/assets/audio/chukiriya.mp3#t=0');
});

test('isSupportedAudioUploadFile accepts MP3, WAV, OGG, and M4A and rejects unsupported files', () => {
  assert.equal(isSupportedAudioUploadFile({ name: 'juice.mp3', type: 'audio/mpeg' }), true);
  assert.equal(isSupportedAudioUploadFile({ name: 'yawe-dase.WAV', type: '' }), true);
  assert.equal(isSupportedAudioUploadFile({ name: 'siyatu.ogg', type: 'audio/ogg' }), true);
  assert.equal(isSupportedAudioUploadFile({ name: 'chukiriya.m4a', type: 'audio/mp4' }), true);
  assert.equal(isSupportedAudioUploadFile({ name: 'cover.png', type: 'image/png' }), false);
  assert.equal(isSupportedAudioUploadFile({ name: 'notes.txt', type: 'text/plain' }), false);
});

test('isValidYouTubeVideoId and resolveTrackAudio resolve official YouTube streams and direct audio properly', () => {
  assert.equal(isValidYouTubeVideoId('bTT3qns77_Q'), true);
  assert.equal(isValidYouTubeVideoId('invalid'), false);
  assert.equal(isValidYouTubeVideoId(null), false);

  const ytTrack = resolveTrackAudio(
    { id: 'juice', audioUrl: null, youtubeVideoId: 'bTT3qns77_Q' },
    {},
  );
  assert.equal(ytTrack.sourceType, 'youtube');
  assert.equal(ytTrack.youtubeVideoId, 'bTT3qns77_Q');
  assert.equal(ytTrack.available, true);

  const missingTrack = resolveTrackAudio(
    { id: 'missing', audioUrl: null, youtubeVideoId: null },
    {},
  );
  assert.equal(missingTrack.sourceType, 'unavailable');
  assert.equal(missingTrack.available, false);
});

test('buildWhatsAppContactUrl formats wa.me URL and pre-filled message cleanly', () => {
  assert.equal(
    buildWhatsAppContactUrl('+94772584242', 'Hello Ashen! I would like to contact you.'),
    'https://wa.me/94772584242?text=Hello%20Ashen!%20I%20would%20like%20to%20contact%20you.',
  );
  assert.equal(
    buildWhatsAppContactUrl('+94 77 258 42 42'),
    'https://wa.me/94772584242',
  );
});
