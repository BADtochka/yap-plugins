definePlugin({
  activate(yap) {
    yap.providers.registerCatalogProvider(input => yap.tools.musicbrainz('catalog', input));
    yap.providers.registerMetadataProvider(input => yap.tools.musicbrainz('metadata', input));
    yap.settings.register({id:'options', title:"MusicBrainz", tree:{type:'Tool',name:'musicbrainz'}});
  }
});
