import { describe, expect, it } from 'vitest';
import HexletCode from '../src/index.js';

describe('HexletCode.formFor', () => {
  const template = {
    name: 'rob',
    job: 'hexlet',
    gender: 'm',
  };

  it('generates an empty form', () => {
    const form = HexletCode.formFor(template, {}, () => undefined);

    expect(form).toBe('<form action="#" method="post"></form>');
  });

  it('generates a form with a custom URL', () => {
    const form = HexletCode.formFor(template, { url: '/users' }, () => undefined);

    expect(form).toBe('<form action="/users" method="post"></form>');
  });

  it('generates a form with a custom method', () => {
    const form = HexletCode.formFor(template, { method: 'get' }, () => undefined);

    expect(form).toBe('<form action="#" method="get"></form>');
  });
});
