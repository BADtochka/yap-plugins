definePlugin({
  activate(yap) {
    yap.providers.registerMetadataProvider(input => yap.tools.ommr('metadata', input));
    yap.providers.registerCatalogProvider(input => yap.tools.ommr('catalog', input));
    yap.settings.register({id:'options', title:"OMMR", tree:{type:'Tool',name:'ommr'}});
  }
});
