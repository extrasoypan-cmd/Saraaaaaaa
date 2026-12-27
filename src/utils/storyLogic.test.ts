import test from 'node:test';
import assert from 'node:assert/strict';
import { historiaConfig } from '../config/historiaConfig';
import {
  clampLetterParagraphCount,
  getAdjacentPhotoIndex,
  getPhotoDisplayDimensions,
  getReasonsProgress,
  resolveFeaturedPhotos,
  shouldAutostartFromSearch,
  toggleRevealedReason,
} from './storyLogic';

test('getPhotoDisplayDimensions swaps aspect ratio for 90 degree rotation', () => {
  const normal = getPhotoDisplayDimensions({ width: 1080, height: 1356, rotationDeg: 0 });
  assert.equal(normal.isQuarterTurn, false);
  assert.ok(Math.abs(normal.aspectRatio - 1080 / 1356) < 0.0001);

  const rotated = getPhotoDisplayDimensions({ width: 1079, height: 1106, rotationDeg: 90 });
  assert.equal(rotated.isQuarterTurn, true);
  assert.ok(Math.abs(rotated.aspectRatio - 1106 / 1079) < 0.0001);
});

test('toggleRevealedReason adds and removes ids immutably', () => {
  const first = toggleRevealedReason([], 'r1');
  assert.deepEqual(first, ['r1']);

  const second = toggleRevealedReason(first, 'r2');
  assert.deepEqual(second, ['r1', 'r2']);

  const toggledOff = toggleRevealedReason(second, 'r1');
  assert.deepEqual(toggledOff, ['r2']);
  assert.deepEqual(first, ['r1']);
});

test('getReasonsProgress tracks completion accurately and deduplicates ids', () => {
  assert.deepEqual(getReasonsProgress(['a', 'a', 'b'], 3), {
    count: 2,
    total: 3,
    allRevealed: false,
  });
  assert.deepEqual(getReasonsProgress(['a', 'b', 'c'], 3), {
    count: 3,
    total: 3,
    allRevealed: true,
  });
  assert.deepEqual(getReasonsProgress([], 0), {
    count: 0,
    total: 0,
    allRevealed: false,
  });
});

test('getAdjacentPhotoIndex wraps around cleanly', () => {
  assert.equal(getAdjacentPhotoIndex(0, -1, 5), 4);
  assert.equal(getAdjacentPhotoIndex(4, 1, 5), 0);
  assert.equal(getAdjacentPhotoIndex(2, 1, 5), 3);
  assert.equal(getAdjacentPhotoIndex(0, 1, 0), -1);
});

test('clampLetterParagraphCount clamps bounds properly', () => {
  assert.equal(clampLetterParagraphCount(-2, 5), 0);
  assert.equal(clampLetterParagraphCount(3, 5), 3);
  assert.equal(clampLetterParagraphCount(10, 5), 5);
  assert.equal(clampLetterParagraphCount(2, 0), 0);
});

test('historiaConfig has all required sections and unique local photo paths', () => {
  assert.equal(historiaConfig.identity.projectTitle, 'CONTIGO');
  assert.equal(historiaConfig.identity.recipientName, 'Sara');
  assert.equal(historiaConfig.identity.creatorName, 'Isai');
  assert.equal(historiaConfig.storySection.photos.length, 5);

  const ids = new Set(historiaConfig.storySection.photos.map((p) => p.id));
  assert.equal(ids.size, 5);

  for (const photo of historiaConfig.storySection.photos) {
    assert.ok(photo.src.startsWith('./assets/aistudio/'), `Expected relative local path for ${photo.id}`);
  }

  const featured = resolveFeaturedPhotos(historiaConfig);
  assert.equal(featured.length, 3);
});

test('shouldAutostartFromSearch parses autostart flag accurately', () => {
  assert.equal(shouldAutostartFromSearch('?autostart=1'), true);
  assert.equal(shouldAutostartFromSearch('?foo=bar&autostart=1'), true);
  assert.equal(shouldAutostartFromSearch('?autostart=0'), false);
  assert.equal(shouldAutostartFromSearch(''), false);
});
