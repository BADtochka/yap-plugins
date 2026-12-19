definePlugin({
  activate(yap) {
    yap.providers.registerCatalogProvider(input => yap.tools.itunes('catalog', input));
    yap.providers.registerMetadataProvider(input => yap.tools.itunes('metadata', input));
    yap.settings.register({id:'options', title:"iTunes", tree:{type:'Tool',name:'itunes'}});
  }
});
