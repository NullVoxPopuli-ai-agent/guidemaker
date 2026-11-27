import Controller from '@ember/controller';
import { service } from '@ember/service';
import { g, i } from 'decorator-transforms/runtime-esm';

class ApplicationController extends Controller {
  static {
    g(this.prototype, "guidemaker", [service]);
  }
  #guidemaker = (i(this, "guidemaker"), void 0);
  static {
    g(this.prototype, "page", [service]);
  }
  #page = (i(this, "page"), void 0);
  get currentYear() {
    return new Date().getFullYear();
  }
}

export { ApplicationController as default };
//# sourceMappingURL=application.js.map
