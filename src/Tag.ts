type Attributes = Record<string, string | number>;

const singleTags = [
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
];

class Tag {
  constructor(
    private name: string,
    private attributes: Attributes = {},
    private content: string = '',
  ) {}

  toString(): string {
    const attributes = Object.entries(this.attributes)
      .map(([key, value]) => ` ${key}="${value}"`)
      .join('');

    const openingTag = `<${this.name}${attributes}>`;

    if (singleTags.includes(this.name)) {
      return openingTag;
    }

    return `${openingTag}${this.content}</${this.name}>`;
  }
}

export default Tag;
