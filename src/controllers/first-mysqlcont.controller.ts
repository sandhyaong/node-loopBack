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
import {FirstapiMysqlRepository} from '../repositories';

export class FirstMysqlcontController {
  constructor(
    @repository(FirstapiMysqlRepository)
    public firstapiMysqlRepository : FirstapiMysqlRepository,
  ) {}

  @post('/fisrtMySql')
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
    return this.firstapiMysqlRepository.create(firstapi);
  }

  @get('/fisrtMySql/count')
  @response(200, {
    description: 'Firstapi model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Firstapi) where?: Where<Firstapi>,
  ): Promise<Count> {
    return this.firstapiMysqlRepository.count(where);
  }

  @get('/fisrtMySql')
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
    return this.firstapiMysqlRepository.find(filter);
  }

  @patch('/fisrtMySql')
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
    return this.firstapiMysqlRepository.updateAll(firstapi, where);
  }

  @get('/fisrtMySql/{id}')
  @response(200, {
    description: 'Firstapi model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Firstapi, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.number('id') id: number,
    @param.filter(Firstapi, {exclude: 'where'}) filter?: FilterExcludingWhere<Firstapi>
  ): Promise<Firstapi> {
    return this.firstapiMysqlRepository.findById(id, filter);
  }

  @patch('/fisrtMySql/{id}')
  @response(204, {
    description: 'Firstapi PATCH success',
  })
  async updateById(
    @param.path.number('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Firstapi, {partial: true}),
        },
      },
    })
    firstapi: Firstapi,
  ): Promise<void> {
    await this.firstapiMysqlRepository.updateById(id, firstapi);
  }

  @put('/fisrtMySql/{id}')
  @response(204, {
    description: 'Firstapi PUT success',
  })
  async replaceById(
    @param.path.number('id') id: number,
    @requestBody() firstapi: Firstapi,
  ): Promise<void> {
    await this.firstapiMysqlRepository.replaceById(id, firstapi);
  }

  @del('/fisrtMySql/{id}')
  @response(204, {
    description: 'Firstapi DELETE success',
  })
  async deleteById(@param.path.number('id') id: number): Promise<void> {
    await this.firstapiMysqlRepository.deleteById(id);
  }
}
