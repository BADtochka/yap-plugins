definePlugin({
  activate(yap) {
    yap.providers.registerLyricsProvider(input => yap.tools.genius('lyrics', input));
    yap.providers.registerMetadataProvider(input => yap.tools.genius('metadata', input));
    yap.settings.register({id:'options', title:"Genius", tree:{type:'Tool',name:'genius'}});
  }
});
