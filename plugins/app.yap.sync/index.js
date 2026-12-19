definePlugin({
  activate(yap) {
    yap.providers.registerSyncProvider(input => yap.tools.sync('sync', input));
    yap.settings.register({id:'options', title:"YAP Sync", tree:{type:'Tool',name:'sync'}});
  }
});
