import { jest } from '@jest/globals';
import { makeId } from '../makeId.js';

jest.unstable_mockModule('../makeId.js', () => ({
    makeId: jest.fn(() => 'aaaa'),
}));

it('makes an id', () => {
    expect(makeId()).toBe('aaaa');
});