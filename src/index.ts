import Tag from './Tag.js';
import FormBuilder from './FormBuilder.js';

type FormOptions = {
  url?: string;
  method?: string;
};

class HexletCode {
  static formFor<T extends object>(
    template: T,
    options: FormOptions,
    callback: (form: FormBuilder<T>) => void,
  ): string {
    const attributes = {
      action: options.url ?? '#',
      method: options.method ?? 'post',
    };

    const form = new FormBuilder(template);

    callback(form);

    return new Tag('form', attributes, form.toString()).toString();
  }
}

export default HexletCode;
