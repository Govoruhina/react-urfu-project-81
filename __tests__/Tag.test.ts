import { describe, expect, it } from 'vitest';
import Tag from '../src/Tag.js';

describe('Tag', () => {
  it('generates a single tag without attributes', () => {
    expect(new Tag('br').toString()).toBe('<br>');
  });

  it('generates an image tag', () => {
    expect(new Tag('img', { src: 'path/to/image' }).toString()).toBe('<img src="path/to/image">');
  });

  it('generates a tag with multiple attributes', () => {
    expect(
      new Tag('input', {
        type: 'submit',
        value: 'Save',
      }).toString(),
    ).toBe('<input type="submit" value="Save">');
  });

  it('generates a paired tag with content', () => {
    expect(new Tag('label', {}, 'Email').toString()).toBe('<label>Email</label>');
  });

  it('generates a paired tag with attributes', () => {
    expect(new Tag('label', { for: 'email' }, 'Email').toString()).toBe(
      '<label for="email">Email</label>',
    );
  });

  it('generates an empty paired tag', () => {
    expect(new Tag('div').toString()).toBe('<div></div>');
  });

  it('supports numeric attributes', () => {
    expect(new Tag('textarea', { cols: 20, rows: 40 }).toString()).toBe(
      '<textarea cols="20" rows="40"></textarea>',
    );
  });
});
