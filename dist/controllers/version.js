import Controller, { inject } from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';
import compareVersions from 'compare-versions';
import { deprecate } from '@ember/debug';
import { g, i, n } from 'decorator-transforms/runtime-esm';

class VersionController extends Controller {
  static {
    g(this.prototype, "page", [service]);
  }
  #page = (i(this, "page"), void 0);
  static {
    g(this.prototype, "application", [inject]);
  }
  #application = (i(this, "application"), void 0);
  static {
    g(this.prototype, "store", [service]);
  }
  #store = (i(this, "store"), void 0);
  static {
    g(this.prototype, "router", [service]);
  }
  #router = (i(this, "router"), void 0);
  get pages() {
    return this.model.pages;
  }
  get versions() {
    let allVersions = this.application.model.allVersions;
    if (!allVersions) {
      return [];
    }
    return allVersions.sort(compareVersions).reverse();
  }
  selectVersion(version) {
    // Navigate to same section/page if it exists
    const path = this.page.currentPage.url;
    this.store.queryRecord('content', {
      version,
      path
    }).then(() => {
      this.router.transitionTo(`/${version}/${path}`);
    }).catch(() => {
      this.router.transitionTo('version', version);
    });
  }

  // eslint-disable-next-line ember/no-actions-hash
  static {
    n(this.prototype, "selectVersion", [action]);
  }
  actions = {
    selectVersion: version => {
      deprecate('Use of the actions block in the guidemaker version controller is deprecated. If you are accessing controller.actions.selectVersion you can now access controller.selectVersion', false, {
        id: 'guidemaker-version-controller-actions',
        until: '5.0.0',
        for: 'guidemaker',
        since: {
          available: '4.0.3',
          enabled: '4.0.3'
        }
      });
      this.selectVersion(version);
    }
  };
}

export { VersionController as default };
//# sourceMappingURL=version.js.map
