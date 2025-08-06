import {inject, lifeCycleObserver, LifeCycleObserver} from '@loopback/core';
import {juggler} from '@loopback/repository';

const config = {
  name: 'firstapiDBMYSQL',
  connector: 'mysql',
  url: '',
  host: 'localhost',
  port: 3306,
  user: 'new_user',
  password: '12345@A#',
  database: 'MysqlFirstDb',
};

// Observe application's life cycle to disconnect the datasource when
// application is stopped. This allows the application to be shut down
// gracefully. The `stop()` method is inherited from `juggler.DataSource`.
// Learn more at https://loopback.io/doc/en/lb4/Life-cycle.html
@lifeCycleObserver('datasource')
export class FirstapiDbmysqlDataSource
  extends juggler.DataSource
  implements LifeCycleObserver
{
  static dataSourceName = 'firstapiDBMYSQL';
  static readonly defaultConfig = config;

  constructor(
    @inject('datasources.config.firstapiDBMYSQL', {optional: true})
    dsConfig: object = config,
  ) {
    super(dsConfig);
  }
}
