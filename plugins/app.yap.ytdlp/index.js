definePlugin({
  activate(yap) {
    yap.providers.registerSearchProvider(input => yap.tools.ytdlp('search', input));
    yap.providers.registerPreviewProvider(input => yap.tools.ytdlp('preview', input));
    yap.providers.registerDownloadProvider(input => yap.tools.ytdlp('download', input));
    yap.settings.register({id:'options', title:"yt-dlp", tree:{type:'Tool',name:'ytdlp'}});
  }
});
