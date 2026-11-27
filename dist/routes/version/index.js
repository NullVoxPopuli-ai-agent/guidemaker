import Route from '@ember/routing/route';
import { service } from '@ember/service';
import { set } from '@ember/object';
import { hash } from '../../-private/hash.js';
import { g, i } from 'decorator-transforms/runtime-esm';

class VersionIndexRoute extends Route {
  static {
    g(this.prototype, "page", [service]);
  }
  #page = (i(this, "page"), void 0);
  static {
    g(this.prototype, "store", [service]);
  }
  #store = (i(this, "store"), void 0);
  model() {
    let {
      version,
      currentVersion
    } = this.modelFor('version');
    return hash({
      content: this.store.queryRecord('content', {
        path: 'index',
        version
      }),
      version,
      currentVersion
    });
  }
  afterModel(model) {
    let content = model.content;
    set(this.page, 'content', content);
    let version = model.version;
    set(this.page, 'currentVersion', version);
  }
}

export { VersionIndexRoute as default };
//# sourceMappingURL=index.js.map
