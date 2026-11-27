import Route from '@ember/routing/route';
import { service } from '@ember/service';
import { g, i } from 'decorator-transforms/runtime-esm';

class ApplicationRoute extends Route {
  static {
    g(this.prototype, "store", [service]);
  }
  #store = (i(this, "store"), void 0);
  model() {
    return this.store.findRecord('version', 'versions').then(null, err => {
      if (['404', '403'].includes(err?.errors?.[0]?.status)) {
        return {
          currentVersion: 'release'
        };
      }
      throw err;
    });
  }
}

export { ApplicationRoute as default };
//# sourceMappingURL=application.js.map
