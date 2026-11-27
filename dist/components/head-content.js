import Component from '@glimmer/component';
import { service } from '@ember/service';
import { precompileTemplate } from '@ember/template-compilation';
import { g, i } from 'decorator-transforms/runtime-esm';
import { setComponentTemplate } from '@ember/component';

var TEMPLATE = precompileTemplate("{{! Rendered into <head> by ember-cli-head\'s <HeadLayout />. }}\n{{#if this.model.title}}\n  <title>{{this.model.title}}</title>\n{{/if}}\n\n{{#if this.model.description}}\n  <meta name=\"description\" content={{this.model.description}} />\n{{/if}}\n\n<meta name=\"referrer\" content=\"unsafe-url\" />\n\n{{#if this.model.canonical}}\n  <link rel=\"canonical\" href={{this.model.canonical}} />\n{{else if this.model.url}}\n  <link rel=\"canonical\" href={{this.model.url}} />\n{{/if}}\n\n{{#if this.model.date}}\n  <meta property=\"article:published_time\" content={{this.model.date}} />\n{{/if}}\n\n{{#each this.model.tags as |tag|}}\n  <meta property=\"article:tag\" content={{tag}} />\n{{/each}}\n\n{{#if this.model.siteName}}\n  <meta property=\"og:site_name\" content={{this.model.siteName}} />\n{{/if}}\n\n{{#if this.model.articleTitle}}\n  <meta property=\"og:title\" content={{this.model.articleTitle}} />\n{{else if this.model.title}}\n  <meta property=\"og:title\" content={{this.model.title}} />\n{{/if}}\n\n{{#if this.model.url}}\n  <meta property=\"og:url\" content={{this.model.url}} />\n{{/if}}\n\n{{#if this.model.description}}\n  <meta property=\"og:description\" content={{this.model.description}} />\n{{/if}}\n\n{{#if this.model.type}}\n  <meta property=\"og:type\" content={{this.model.type}} />\n{{/if}}\n\n{{#if this.model.imgSrc}}\n  <meta property=\"og:image\" content={{this.model.imgSrc}} />\n  <meta property=\"og:image:type\" content=\"image/png\" />\n  <meta property=\"og:image:width\" content=\"256\" />\n  <meta property=\"og:image:height\" content=\"256\" />\n{{/if}}\n\n<meta name=\"twitter:card\" content=\"summary\" />\n\n{{#if this.model.twitterUsername}}\n  <meta name=\"twitter:site\" content={{this.model.twitterUsername}} />\n  <meta name=\"twitter:creator\" content={{this.model.twitterUsername}} />\n{{/if}}\n\n{{#if this.model.imgSrc}}\n  <meta name=\"twitter:image\" content={{this.model.imgSrc}} />\n{{/if}}\n\n{{#if this.model.articleTitle}}\n  <meta name=\"twitter:title\" content={{this.model.articleTitle}} />\n{{else if this.model.title}}\n  <meta name=\"twitter:title\" content={{this.model.title}} />\n{{/if}}\n\n{{#if this.model.url}}\n  <meta name=\"twitter:url\" content={{this.model.url}} />\n{{/if}}\n\n{{#if this.model.description}}\n  <meta name=\"twitter:description\" content={{this.model.description}} />\n{{/if}}\n\n{{#if this.model.author}}\n  <meta name=\"twitter:label1\" content=\"Written by\" />\n  {{#if this.model.author.name}}\n    <meta name=\"twitter:data1\" content={{this.model.author.name}} />\n  {{else}}\n    <meta name=\"twitter:data1\" content={{this.model.author}} />\n  {{/if}}\n{{/if}}\n\n{{#if this.model.keywords}}\n  <meta name=\"twitter:label2\" content=\"Filed under\" />\n  <meta name=\"twitter:data2\" content={{this.model.keywords}} />\n{{/if}}\n\n{{#if this.model.jsonld}}\n  {{! template-lint-disable no-forbidden-elements }}\n  <script type=\"application/ld+json\">\n    {{this.model.jsonld}}\n  </script>\n{{/if}}\n");

class HeadContent extends Component {
  static {
    g(this.prototype, "model", [service('head-data')]);
  }
  #model = (i(this, "model"), void 0);
}
setComponentTemplate(TEMPLATE, HeadContent);

export { HeadContent as default };
//# sourceMappingURL=head-content.js.map
