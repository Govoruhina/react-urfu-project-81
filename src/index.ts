import Tag from './Tag.js';

type FormOptions = {
  url?: string;
  method?: string;
};

class HexletCode {
  static formFor(
    _template: object,
    options: FormOptions,
    _callback: (form: object) => void,
  ): string {
    const attributes = {
      action: options.url ?? '#',
      method: options.method ?? 'post',
    };

    return new Tag('form', attributes).toString();
  }
}

export default HexletCode;
