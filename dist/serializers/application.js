import JSONAPISerializer from '@ember-data/serializer/json-api';

/* eslint-disable prettier/prettier */

// This serializer must exist because of https://deprecations.emberjs.com/ember-data/v3.x/#toc_ember-data-default-serializers

class ApplicationSerializer extends JSONAPISerializer {}

export { ApplicationSerializer as default };
//# sourceMappingURL=application.js.map
