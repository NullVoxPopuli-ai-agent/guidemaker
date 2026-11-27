import Service, { service } from '@ember/service';
import { computed, get } from '@ember/object';
import { assert } from '@ember/debug';
import { g, i, n } from 'decorator-transforms/runtime-esm';

/* eslint-disable prettier/prettier, ember/no-get, getter-return, ember/no-computed-properties-in-native-classes */

function buildPageTreeNode(pages, page, parent, depth = 0) {
  let filteredPages = pages.filter(page => !page.isHeading);
  let pageTreeNode = {
    page,
    parent,
    subNodes: new Map()
  };
  let subNodes = filteredPages.map(page => page.pages ? buildPageTreeNode(page.pages, page, pageTreeNode, depth + 1) : {
    page,
    parent: pageTreeNode
  });
  subNodes.forEach((node, index) => {
    if (index === 0) {
      pageTreeNode.first = node.first || node;
    }
    if (index === subNodes.length - 1) {
      pageTreeNode.last = node.last || node;
    }
    let nextNode = subNodes[index + 1];
    if (nextNode) {
      let prevPage = node.last || node;
      let nextPage = nextNode.first || nextNode;
      prevPage.next = nextPage;
      nextPage.prev = prevPage;
    }
    let url = node.page.id || node.page.url;
    let lastSlash = url.lastIndexOf('/');
    let segment = url.substr(lastSlash + 1);
    assert(`Received an invalid page url/id: ${url}, whose parent url was: ${page.id || page.url}. Page urls/ids must be equal to the page url/id of their parent page, plus an additional segment for the page itself. The only exception is the main 'index' page, which has a single subpage with whose url is the empty string, ''`, url === '' || !page || url.substr(0, lastSlash) === (page.id || page.url));
    assert(`You can only have one page/section with a given title at any level in the guides, received duplicate: ${segment}`, !pageTreeNode.subNodes.has(segment));
    pageTreeNode.subNodes.set(segment, node);
  });
  return pageTreeNode;
}
class PageService extends Service {
  static {
    g(this.prototype, "router", [service]);
  }
  #router = (i(this, "router"), void 0);
  static {
    g(this.prototype, "headData", [service]);
  }
  #headData = (i(this, "headData"), void 0);
  pages = null;
  get pageTree() {
    let {
      pages
    } = this;
    return buildPageTreeNode(pages.slice ? pages.slice() : pages);
  }
  static {
    n(this.prototype, "pageTree", [computed('pages')]);
  }
  get _currentNode() {
    let contentId = get(this, 'content.id');
    if (!contentId) {
      return;
    }
    let path = contentId.split('/');
    let current = this.pageTree;
    for (let segment of path) {
      current = current.subNodes.get(segment);
      if (!current) {
        return;
      }
    }
    if (get(current, 'page.id') === 'index') {
      // special case for the index section - there should always be only
      // exactly 1 page in the "index" section, and it should be the default
      assert("The `index` section of the guides must contain exactly one subpage with `url: ''`", current.subNodes.size === 1 && current.subNodes.has(''));
      return current.subNodes.get('');
    }
    return current;
  }
  static {
    n(this.prototype, "_currentNode", [computed('content.id', 'pageTree')]);
  }
  get currentSection() {
    return get(this, '_currentNode.parent.page');
  }

  /**
   * Find the TOC item that matches the current visible content. This is needed because the title comes
   * from the TOC and not the content. Also we use this to compute nextPage and previousPage
   * @return {Promise} the current page as a POJO
   */
  static {
    n(this.prototype, "currentSection", [computed('_currentNode.parent.page')]);
  }
  get currentPage() {
    return get(this, '_currentNode.page');
  }
  static {
    n(this.prototype, "currentPage", [computed('_currentNode.page')]);
  }
  get isFirstPage() {
    return this._currentNode !== undefined && this._currentNode === get(this, '_currentNode.parent.first');
  }
  static {
    n(this.prototype, "isFirstPage", [computed('_currentNode.parent.first')]);
  }
  get isLastPage() {
    return this._currentNode !== undefined && this._currentNode === get(this, '_currentNode.parent.last');
  }
  static {
    n(this.prototype, "isLastPage", [computed('_currentNode.parent.last')]);
  }
  get previousPage() {
    return get(this, '_currentNode.prev.page');
  }
  static {
    n(this.prototype, "previousPage", [computed('_currentNode.prev.page')]);
  }
  get previousIsFirstPage() {
    return get(this, '_currentNode.prev') !== undefined && get(this, '_currentNode.prev') === get(this, '_currentNode.prev.parent.first');
  }
  static {
    n(this.prototype, "previousIsFirstPage", [computed('_currentNode.prev.parent.first')]);
  }
  get previousIsLastPage() {
    return get(this, '_currentNode.prev') !== undefined && get(this, '_currentNode.prev') === get(this, '_currentNode.prev.parent.last');
  }
  static {
    n(this.prototype, "previousIsLastPage", [computed('_currentNode.prev.parent.last')]);
  }
  get nextPage() {
    return get(this, '_currentNode.next.page');
  }
  static {
    n(this.prototype, "nextPage", [computed('_currentNode.next.page')]);
  }
  get nextIsFirstPage() {
    return get(this, '_currentNode.next') !== undefined && get(this, '_currentNode.next') === get(this, '_currentNode.next.parent.first');
  }
  static {
    n(this.prototype, "nextIsFirstPage", [computed('_currentNode.next.parent.first')]);
  }
  get nextIsLastPage() {
    return get(this, '_currentNode.next') !== undefined && get(this, '_currentNode.next') === get(this, '_currentNode.next.parent.last');
  }
  static {
    n(this.prototype, "nextIsLastPage", [computed('_currentNode.next.parent.last')]);
  }
  get previousSection() {
    let current = this._currentNode;
    let currentSection = this.currentSection;
    while (current) {
      if (get(current, 'parent.page') !== currentSection) {
        return get(current, 'parent.page');
      }
      current = current.prev;
    }
    return;
  }
  static {
    n(this.prototype, "previousSection", [computed('_currentNode', 'currentSection')]);
  }
  get nextSection() {
    let current = this._currentNode;
    let currentSection = this.currentSection;
    while (current) {
      if (get(current, 'parent.page') !== currentSection) {
        return get(current, 'parent.page');
      }
      current = current.next;
    }
    return;
  }
  static {
    n(this.prototype, "nextSection", [computed('_currentNode', 'currentSection')]);
  }
}

export { PageService as default };
//# sourceMappingURL=page.js.map
