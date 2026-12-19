definePlugin({
  activate(yap) {
    yap.providers.registerLyricsProvider(input => yap.tools.lyrica('lyrics', input));
    yap.settings.register({id:'options', title:"Lyrica", tree:{type:'Tool',name:'lyrica'}});
  }
});
