import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {FirstapiDbmysqlDataSource} from '../datasources';
import {Firstapi, FirstapiRelations} from '../models';

export class FirstapiMysqlRepository extends DefaultCrudRepository<
  Firstapi,
  typeof Firstapi.prototype.id,
  FirstapiRelations
> {
  constructor(
    @inject('datasources.firstapiDBMYSQL') dataSource: FirstapiDbmysqlDataSource,
  ) {
    super(Firstapi, dataSource);
  }
}
