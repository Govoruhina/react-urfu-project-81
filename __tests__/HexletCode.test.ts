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

    expect(form).toBe('<form method="post" action="#"></form>');
  });

  it('generates a form with a custom URL', () => {
    const form = HexletCode.formFor(template, { url: '/users' }, () => undefined);

    expect(form).toBe('<form method="post" action="/users"></form>');
  });

  it('generates a form with a custom method', () => {
    const form = HexletCode.formFor(template, { method: 'get' }, () => undefined);

    expect(form).toBe('<form method="get" action="#"></form>');
  });

  it('generates input and textarea fields', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name');
      f.input('job', { as: 'textarea' });
    });

    expect(form).toBe(
      '<form method="post" action="#">' +
        '<label for="name">Name</label>' +
        '<input name="name" type="text" value="rob">' +
        '<label for="job">Job</label>' +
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
      '<form method="post" action="#">' +
        '<label for="name">Name</label>' +
        '<input name="name" type="text" value="rob" class="user-input">' +
        '<label for="job">Job</label>' +
        '<input name="job" type="text" value="hexlet">' +
        '</form>',
    );
  });

  it('generates textarea with default attributes', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('job', { as: 'textarea' });
    });

    expect(form).toBe(
      '<form method="post" action="#">' +
        '<label for="job">Job</label>' +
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
      '<form method="post" action="#">' +
        '<label for="job">Job</label>' +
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

  it('generates a submit button with default text', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name');
      f.input('job', { as: 'textarea' });
      f.submit();
    });

    expect(form).toBe(
      '<form method="post" action="#">' +
        '<label for="name">Name</label>' +
        '<input name="name" type="text" value="rob">' +
        '<label for="job">Job</label>' +
        '<textarea cols="20" rows="40" name="job">hexlet</textarea>' +
        '<input type="submit" value="Save">' +
        '</form>',
    );
  });

  it('generates a submit button with custom text', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name');
      f.submit('Wow');
    });

    expect(form).toBe(
      '<form method="post" action="#">' +
        '<label for="name">Name</label>' +
        '<input name="name" type="text" value="rob">' +
        '<input type="submit" value="Wow">' +
        '</form>',
    );
  });
});
