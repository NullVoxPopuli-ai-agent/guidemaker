/**
 * The app's router is `router:main`, so the addon adds its routes without
 * importing the app's `router.js`.
 */
function initialize(application) {
  let Router = application.resolveRegistration('router:main');
  Router.map(function () {
    this.route('version', {
      path: ':version'
    }, function () {
      this.route('show', {
        path: '*path'
      });
    });
  });
}
var routes = {
  initialize
};

export { routes as default, initialize };
//# sourceMappingURL=routes.js.map
