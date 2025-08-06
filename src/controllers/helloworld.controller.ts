// Uncomment these imports to begin using these cool features!

// import {inject} from '@loopback/core';
import {get} from '@loopback/rest';

export class HelloworldController {
  constructor() {}
  @get('/hello-world')
  async sayHello(): Promise<string> {
    console.log('Yes it was called');
    return 'Hello World';
  }
}
