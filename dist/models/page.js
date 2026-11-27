import Model, { attr } from '@ember-data/model';
import { g, i } from 'decorator-transforms/runtime-esm';

class PageModel extends Model {
  static {
    g(this.prototype, "title", [attr('string')]);
  }
  #title = (i(this, "title"), void 0);
  static {
    g(this.prototype, "pages", [attr]);
  }
  #pages = (i(this, "pages"), void 0);
  static {
    g(this.prototype, "skipToc", [attr('boolean')]);
  }
  #skipToc = (i(this, "skipToc"), void 0);
  static {
    g(this.prototype, "isHeading", [attr('boolean')]);
  }
  #isHeading = (i(this, "isHeading"), void 0);
}

export { PageModel as default };
//# sourceMappingURL=page.js.map
