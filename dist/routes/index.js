import Route from '@ember/routing/route';
import { service } from '@ember/service';
import { g, i } from 'decorator-transforms/runtime-esm';

class IndexRoute extends Route {
  static {
    g(this.prototype, "router", [service]);
  }
  #router = (i(this, "router"), void 0);
  redirect() {
    this.router.transitionTo('version', 'release');
  }
}

export { IndexRoute as default };
//# sourceMappingURL=index.js.map
