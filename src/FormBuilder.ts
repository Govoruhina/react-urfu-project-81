import Tag from './Tag.js';

type InputOptions = Record<string, string | number> & {
  as?: 'input' | 'textarea';
};

class FormBuilder<T extends object> {
  private fields: string[] = [];

  constructor(private template: T) {}

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const value = String(this.template[name as keyof T]);
    const { as = 'input', ...attributes } = options;

    if (as === 'textarea') {
      const tag = new Tag(
        'textarea',
        {
          cols: 20,
          rows: 40,
          name,
          ...attributes,
        },
        value,
      );

      this.fields.push(tag.toString());
    } else {
      const tag = new Tag('input', {
        name,
        type: 'text',
        value,
        ...attributes,
      });

      this.fields.push(tag.toString());
    }
  }

  toString(): string {
    return this.fields.join('');
  }
}

export default FormBuilder;
