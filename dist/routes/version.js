import Route from '@ember/routing/route';
import { set } from '@ember/object';
import { service } from '@ember/service';
import { hash } from '../-private/hash.js';
import { g, i } from 'decorator-transforms/runtime-esm';

class VersionRoute extends Route {
  static {
    g(this.prototype, "page", [service]);
  }
  #page = (i(this, "page"), void 0);
  static {
    g(this.prototype, "store", [service]);
  }
  #store = (i(this, "store"), void 0);
  model(params) {
    let applicationModel = this.modelFor('application');
    let currentVersion = applicationModel.currentVersion;
    let queryVersion = params.version;
    if (params.version === 'release') {
      queryVersion = currentVersion;
    }
    return hash({
      pages: this.store.query('page', {
        version: queryVersion
      }),
      allVersions: applicationModel.allVersions,
      currentVersion,
      version: queryVersion
    });
  }
  afterModel(model) {
    set(this.page, 'pages', model.pages);
  }
}

export { VersionRoute as default };
//# sourceMappingURL=version.js.map
