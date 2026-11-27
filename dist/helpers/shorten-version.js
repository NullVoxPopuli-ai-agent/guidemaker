import { helper } from '@ember/component/helper';

function shortenVersion([version = '']) {
  return version.slice(version.indexOf('v') + 1 || 0, version.lastIndexOf('.') === version.indexOf('.') ? version.length : version.lastIndexOf('.'));
}
var shortenVersion_default = helper(shortenVersion);

export { shortenVersion_default as default, shortenVersion };
//# sourceMappingURL=shorten-version.js.map
