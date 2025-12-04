import zapier, { defineApp } from "zapier-platform-core";
import packageJson from '../package.json' with {type:'json'}

import authentication from "./authentication.js";
import { before, after } from "./middlewares.js";

import getMedia from './triggers/media.js';
import createMedia from './creates/media.js'

export default defineApp({
  version: packageJson.version,
  platformVersion: zapier.version,
  authentication,
  beforeRequest: [...before],
  afterResponse: [...after],
  triggers: {
    [getMedia.key]: getMedia
  },
  creates: {
    [createMedia.key]: createMedia
  },
});
