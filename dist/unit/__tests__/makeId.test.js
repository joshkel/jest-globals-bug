import { jest } from '@jest/globals';
import { makeId } from '../makeId.js';
jest.mock('../makeId');
it('makes an id', () => {
    expect(makeId()).toBe('aaaa');
});
//# sourceMappingURL=makeId.test.js.map