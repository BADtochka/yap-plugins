definePlugin({activate(yap) {
  yap.pages.register({id:'on-air',title:'Сейчас играет',render(){
    const track=yap.player.useCurrentTrack();
    return {type:'Page',children:[
      {type:'Text',size:'large',children:track?.title || 'Нет активного трека'},
      {type:'Text',children:track?.artists.join(', ') || ''},
      {type:'Row',children:[
        {type:'Button',children:'Назад',onClick:()=>yap.player.previous()},
        {type:'Button',children:yap.player.useState()?.playing?'Пауза':'Играть',onClick:()=>yap.player.toggle()},
        {type:'Button',children:'Далее',onClick:()=>yap.player.next()}
      ]}
    ]};
  }});
}});
