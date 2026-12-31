import { Link } from '../Nodes/Link.js';

export type Choices = string[] | { text: string; value: unknown }[];

export class Socket {
  public readonly links: Link[] = [];

  constructor(
    public readonly valueTypeName: string,
    public readonly name: string,
    public value?: unknown,
    public readonly label?: string,
    public readonly valueChoices?: Choices, // if not empty, value must be one of these.
  ) {}
}
