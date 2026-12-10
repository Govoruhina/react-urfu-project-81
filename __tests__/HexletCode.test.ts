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

  it('generates input and textarea fields', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name');
      f.input('job', { as: 'textarea' });
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<input name="name" type="text" value="rob">' +
        '<textarea cols="20" rows="40" name="job">hexlet</textarea>' +
        '</form>',
    );
  });

  it('supports additional attributes', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name', { class: 'user-input' });
      f.input('job');
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<input name="name" type="text" value="rob" class="user-input">' +
        '<input name="job" type="text" value="hexlet">' +
        '</form>',
    );
  });

  it('generates textarea with default attributes', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('job', { as: 'textarea' });
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<textarea cols="20" rows="40" name="job">hexlet</textarea>' +
        '</form>',
    );
  });

  it('overrides default textarea attributes', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('job', {
        as: 'textarea',
        rows: 50,
        cols: 50,
      });
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<textarea cols="50" rows="50" name="job">hexlet</textarea>' +
        '</form>',
    );
  });

  it('throws an error for a missing field', () => {
    expect(() => {
      HexletCode.formFor(template, {}, (f) => {
        f.input('age');
      });
    }).toThrow("Field 'age' does not exist in the template.");
  });
});
