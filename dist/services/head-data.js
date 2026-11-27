import Service, { service } from '@ember/service';
import { computed } from '@ember/object';
import { alias, reads } from '@ember/object/computed';
import { getOwner } from '@ember/owner';
import { isPresent } from '@ember/utils';
import { g, i, n } from 'decorator-transforms/runtime-esm';

/* eslint-disable ember/no-computed-properties-in-native-classes, ember/require-computed-property-dependencies */
class HeadDataService extends Service {
  static {
    g(this.prototype, "router", [service]);
  }
  #router = (i(this, "router"), void 0);
  static {
    g(this.prototype, "page", [service]);
  }
  #page = (i(this, "page"), void 0);
  static {
    g(this.prototype, "guidemaker", [service]);
  }
  #guidemaker = (i(this, "guidemaker"), void 0);
  static {
    g(this.prototype, "routeName", [alias('router.currentRouteName')]);
  }
  #routeName = (i(this, "routeName"), void 0);
  get config() {
    let config = getOwner(this).resolveRegistration('config:environment') ?? {};
    let guidemaker = config.guidemaker ?? {};
    let meta = config['ember-meta'] ?? {};
    return {
      ...meta,
      description: meta.description ?? guidemaker.description,
      title: meta.title ?? guidemaker.title
    };
  }
  get currentRoute() {
    return getOwner(this).lookup(`route:${this.routeName}`);
  }
  static {
    n(this.prototype, "currentRoute", [computed('routeName')]);
  }
  get currentRouteMeta() {
    return this.currentRoute?.metaInfo || this.currentRoute?.currentModel;
  }
  static {
    n(this.prototype, "currentRouteMeta", [computed('routeName')]);
  }
  get currentRouteModel() {
    return this.currentRoute?.currentModel?.content;
  }

  /**
   * Used for og:title and twitter:title, in place of `title`.
   */
  static {
    n(this.prototype, "currentRouteModel", [computed('routeName')]);
  }
  static {
    g(this.prototype, "articleTitle", [reads('currentRouteMeta.articleTitle')]);
  }
  #articleTitle = (i(this, "articleTitle"), void 0);
  static {
    g(this.prototype, "author", [reads('currentRouteMeta.author')]);
  }
  #author = (i(this, "author"), void 0);
  /**
   * Used for the twitter "Written by" label.
   */
  static {
    g(this.prototype, "categories", [reads('currentRouteMeta.categories')]);
  }
  #categories = (i(this, "categories"), void 0);
  static {
    g(this.prototype, "date", [reads('currentRouteMeta.date')]);
  }
  #date = (i(this, "date"), void 0);
  get imgSrc() {
    return this.currentRouteMeta?.imgSrc ?? this.config.imgSrc;
  }
  static {
    n(this.prototype, "imgSrc", [computed('currentRouteMeta.imgSrc', 'routeName', 'config.imgSrc')]);
  }
  get jsonld() {
    let jsonld = this.currentRouteMeta?.jsonld;
    return jsonld ? JSON.stringify(jsonld) : false;
  }

  /**
   * Used for the twitter "Filed under" label.
   */
  static {
    n(this.prototype, "jsonld", [computed('currentRouteMeta.jsonld', 'routeName')]);
  }
  get keywords() {
    return this.categories ? this.categories.join(', ') : null;
  }
  static {
    n(this.prototype, "keywords", [computed('categories', 'routeName')]);
  }
  get siteName() {
    return this.currentRouteMeta?.siteName ?? this.config.siteName;
  }
  static {
    n(this.prototype, "siteName", [computed('currentRouteMeta.siteName', 'routeName', 'config.siteName')]);
  }
  static {
    g(this.prototype, "tags", [reads('categories')]);
  }
  #tags = (i(this, "tags"), void 0);
  get twitterUsername() {
    return this.currentRouteMeta?.twitterUsername ?? this.config.twitterUsername;
  }

  /**
   * Used for og:type.
   */
  static {
    n(this.prototype, "twitterUsername", [computed('currentRouteMeta.twitterUsername', 'routeName', 'config.twitterUsername')]);
  }
  get type() {
    return this.currentRouteMeta?.type ?? 'website';
  }
  static {
    n(this.prototype, "type", [computed('currentRouteMeta.type', 'routeName')]);
  }
  get title() {
    if (!this.page.currentPage || !this.page.currentSection) {
      return this.guidemaker.title;
    }
    let title = `${this.page.currentPage.title} - ${this.page.currentSection.title}`;
    if (this.guidemaker.title) {
      title += ` - ${this.guidemaker.title}`;
    }
    return title;
  }
  static {
    n(this.prototype, "title", [computed('routeName', 'page.{currentPage,currentSection}')]);
  }
  get description() {
    return this.currentRouteModel?.description ?? this.config.description;
  }
  static {
    n(this.prototype, "description", [computed('routeName')]);
  }
  get slug() {
    if (!this.currentRouteModel) {
      return null;
    }
    if (this.currentRouteModel.id === 'index') {
      return this.page.currentVersion;
    }
    return `${this.page.currentVersion}/${this.currentRouteModel.id.replace(/\/index$/, '')}`;
  }

  /**
   * Pages of older versions point to the same page of `release`, unless
   * their front matter has a `canonical`.
   */
  static {
    n(this.prototype, "slug", [computed('routeName')]);
  }
  get canonical() {
    if (!this.currentRouteModel) {
      return null;
    }
    let url = this.config.url;
    if (!isPresent(url)) {
      return undefined;
    }
    if (isPresent(this.currentRouteModel.canonical)) {
      return this.currentRouteModel.canonical;
    }
    let slug;
    if (this.currentRouteModel.id === 'index') {
      slug = 'release';
    } else {
      slug = `release/${this.currentRouteModel.id.replace(/\/index$/, '')}`;
    }
    return `${url}${slug}/`;
  }
  static {
    n(this.prototype, "canonical", [computed('routeName')]);
  }
  get url() {
    let url = this.config.url;
    if (!isPresent(url)) {
      return undefined;
    }
    if (this.slug) {
      url = `${url}${this.slug}/`;
    }
    return url;
  }
  static {
    n(this.prototype, "url", [computed('routeName')]);
  }
}

export { HeadDataService as default };
//# sourceMappingURL=head-data.js.map
