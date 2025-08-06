import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {FirstapiDbDataSource} from '../datasources';
import {Firstapi, FirstapiRelations} from '../models';

export class FirstapiRRepository extends DefaultCrudRepository<
  Firstapi,
  typeof Firstapi.prototype.email,
  FirstapiRelations
> {
  constructor(
    @inject('datasources.firstapiDB') dataSource: FirstapiDbDataSource,
  ) {
    super(Firstapi, dataSource);
  }
}
