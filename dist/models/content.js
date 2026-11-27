import Model, { attr } from '@ember-data/model';
import { g, i } from 'decorator-transforms/runtime-esm';

class ContentModel extends Model {
  static {
    g(this.prototype, "title", [attr]);
  }
  #title = (i(this, "title"), void 0);
  static {
    g(this.prototype, "content", [attr]);
  }
  #content = (i(this, "content"), void 0);
  static {
    g(this.prototype, "description", [attr]);
  }
  #description = (i(this, "description"), void 0);
  static {
    g(this.prototype, "canonical", [attr]);
  }
  #canonical = (i(this, "canonical"), void 0);
  static {
    g(this.prototype, "redirect", [attr]);
  }
  #redirect = (i(this, "redirect"), void 0);
  static {
    g(this.prototype, "toc", [attr]);
  }
  #toc = (i(this, "toc"), void 0);
}

export { ContentModel as default };
//# sourceMappingURL=content.js.map
