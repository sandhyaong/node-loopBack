import {
  Count,
  CountSchema,
  Filter,
  FilterExcludingWhere,
  repository,
  Where,
} from '@loopback/repository';
import {
  post,
  param,
  get,
  getModelSchemaRef,
  patch,
  put,
  del,
  requestBody,
  response,
} from '@loopback/rest';
import {Firstapi} from '../models';
import {FirstapiRRepository} from '../repositories';

export class FirstapiController {
  constructor(
    @repository(FirstapiRRepository)
    public firstapiRRepository : FirstapiRRepository,
  ) {}

  @post('/firstapi')
  @response(200, {
    description: 'Firstapi model instance',
    content: {'application/json': {schema: getModelSchemaRef(Firstapi)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Firstapi, {
            title: 'NewFirstapi',
            
          }),
        },
      },
    })
    firstapi: Firstapi,
  ): Promise<Firstapi> {
    return this.firstapiRRepository.create(firstapi);
  }

  @get('/firstapi/count')
  @response(200, {
    description: 'Firstapi model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Firstapi) where?: Where<Firstapi>,
  ): Promise<Count> {
    return this.firstapiRRepository.count(where);
  }

  @get('/firstapi')
  @response(200, {
    description: 'Array of Firstapi model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Firstapi, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Firstapi) filter?: Filter<Firstapi>,
  ): Promise<Firstapi[]> {
    return this.firstapiRRepository.find(filter);
  }

  @patch('/firstapi')
  @response(200, {
    description: 'Firstapi PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Firstapi, {partial: true}),
        },
      },
    })
    firstapi: Firstapi,
    @param.where(Firstapi) where?: Where<Firstapi>,
  ): Promise<Count> {
    return this.firstapiRRepository.updateAll(firstapi, where);
  }

  @get('/firstapi/{id}')
  @response(200, {
    description: 'Firstapi model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Firstapi, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(Firstapi, {exclude: 'where'}) filter?: FilterExcludingWhere<Firstapi>
  ): Promise<Firstapi> {
    return this.firstapiRRepository.findById(id, filter);
  }

  @patch('/firstapi/{id}')
  @response(204, {
    description: 'Firstapi PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Firstapi, {partial: true}),
        },
      },
    })
    firstapi: Firstapi,
  ): Promise<void> {
    await this.firstapiRRepository.updateById(id, firstapi);
  }

  @put('/firstapi/{id}')
  @response(204, {
    description: 'Firstapi PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() firstapi: Firstapi,
  ): Promise<void> {
    await this.firstapiRRepository.replaceById(id, firstapi);
  }

  @del('/firstapi/{id}')
  @response(204, {
    description: 'Firstapi DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.firstapiRRepository.deleteById(id);
  }
}
