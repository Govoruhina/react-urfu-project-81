import Tag from './Tag.js';

type Attributes = Record<string, string | number>;

type InputOptions = {
  [key: string]: string | number | Attributes | undefined;
  as?: 'input' | 'textarea';
  label?: string;
  labelHtml?: Attributes;
};

type Field =
  | {
      type: 'input' | 'textarea';
      name: string;
      value: string;
      attributes: Attributes;
      label: string;
      labelHtml: Attributes;
    }
  | { type: 'submit'; value: string };

function renderField(field: Field): string {
  if (field.type === 'submit') {
    return new Tag('input', {
      type: 'submit',
      value: field.value,
    }).toString();
  }

  const { name, value, attributes } = field;

  const label = new Tag('label', { for: name, ...field.labelHtml }, field.label).toString();

  if (field.type === 'textarea') {
    return (
      label + new Tag('textarea', { cols: 20, rows: 40, name, ...attributes }, value).toString()
    );
  }

  return label + new Tag('input', { name, type: 'text', value, ...attributes }).toString();
}

class FormBuilder<T extends object> {
  private fields: readonly Field[] = [];

  constructor(private readonly template: T) {}

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const value = String(this.template[name as keyof T]);

    const {
      as = 'input',
      label = name.charAt(0).toUpperCase() + name.slice(1),
      labelHtml = {},
      ...rest
    } = options;

    const attributes = Object.fromEntries(
      Object.entries(rest).filter(
        (entry): entry is [string, string | number] =>
          typeof entry[1] === 'string' || typeof entry[1] === 'number',
      ),
    );

    this.fields = [...this.fields, { type: as, name, value, attributes, label, labelHtml }];
  }

  submit(value: string = 'Save'): void {
    this.fields = [...this.fields, { type: 'submit', value }];
  }

  toString(): string {
    return this.fields.map(renderField).join('');
  }
}

export default FormBuilder;
