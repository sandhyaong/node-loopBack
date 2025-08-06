import {Entity, model, property} from '@loopback/repository';

@model()
export class Firstapi extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
    required: false,
  })
  id?: number;

  @property({
    type: 'string',
    default: '',
  })
  name?: string;

  @property({
    type: 'string',
    required: true,
  })
  phone: string;

  @property({
    type: 'string',
    id: true,
    generated: false,
    required: true,
  })
  email: string;

  // Define well-known properties here

  // Indexer property to allow additional data
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [prop: string]: any;

  constructor(data?: Partial<Firstapi>) {
    super(data);
  }
}

export interface FirstapiRelations {
  // describe navigational properties here
}

export type FirstapiWithRelations = Firstapi & FirstapiRelations;
