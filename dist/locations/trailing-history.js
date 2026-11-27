import HistoryLocation from '@ember/routing/history-location';

/* eslint-disable ember/no-classic-classes, prettier/prettier */
var trailingHistory = HistoryLocation.extend({
  formatURL() {
    let url = this._super.apply(this, arguments);
    return formatURL(url);
  }
});
function formatURL(url) {
  let modifiedURL = new URL(url, 'http://example.com');
  if (!modifiedURL.pathname.endsWith('/')) {
    modifiedURL.pathname += '/';
  }
  return `${modifiedURL.pathname}${modifiedURL.search}${modifiedURL.hash}`;
}

export { trailingHistory as default, formatURL };
//# sourceMappingURL=trailing-history.js.map
