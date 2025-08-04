import '../../setupTests';
import { jest } from '@jest/globals';
import { makeId } from '../makeId';

jest.mock('../makeId');

it('makes an id', () => {
    expect(makeId()).toBe('aaaa');
});