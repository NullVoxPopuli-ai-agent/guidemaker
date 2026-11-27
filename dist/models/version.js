import Model, { attr } from '@ember-data/model';
import { g, i } from 'decorator-transforms/runtime-esm';

class VersionModel extends Model {
  static {
    g(this.prototype, "allVersions", [attr]);
  }
  #allVersions = (i(this, "allVersions"), void 0);
  static {
    g(this.prototype, "currentVersion", [attr('string')]);
  }
  #currentVersion = (i(this, "currentVersion"), void 0);
  static {
    g(this.prototype, "ltsVersions", [attr]);
  }
  #ltsVersions = (i(this, "ltsVersions"), void 0);
}

export { VersionModel as default };
//# sourceMappingURL=version.js.map
