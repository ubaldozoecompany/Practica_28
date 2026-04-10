function SongsMain() {

  const fakeSongs = [
        {id: 1, title: "A mi", artist :"Rels B", duration:"3:29"},
        {id: 2, title: "Tienes el don", artist :"Rels B", duration:"4:01"},
        {id: 3, title: "3:45", artist :"Rels B", duration:"3:24"},
        {id: 4, title: "Como antes", artist :"Rels B", duration:"2:22"},
        {id: 5, title: "No Te imaginas", artist :"Rels B", duration:"2:46"},
        {id: 6, title: "Tu vas sin", artist :"Rels B", duration:"1:50"},
        {id: 7, title: "La prision", artist :"Rels B", duration:"3:19"},
        {id: 8, title: "Yo tengo un angel", artist :"Rels B", duration:"2:49"},
        {id: 9, title: "Love It", artist :"Rels B", duration:"3:09"},
        {id: 10, title: "Caida del cielo", artist :"Rels B", duration:"2:12"},
        {id: 11, title: "Los dias contados", artist :"Rels B", duration:"2:41"},
        {id: 12, title: "que le pasa conmigo?", artist :"Rels B", duration:"2:47"},
  ];

  return (
      <SearchResults songs={fakeSongs}/>
  );
}

export default  SongsMain;
/*
import SearchResults from '../SearchResults/SearchResults';

function SongsMain() {

  const searchListSongs = [
    {id: 1, title: "A mi", artist :"Rels B", duration:"3:29"},
    {id: 2, title: "Tienes el don", artist :"Rels B", duration:"4:01"},
    {id: 3, title: "3:45", artist :"Rels B", duration:"3:24"},
    {id: 4, title: "Como antes", artist :"Rels B", duration:"2:22"},
    {id: 5, title: "No Te imaginas", artist :"Rels B", duration:"2:46"},
    {id: 6, title: "Tu vas sin", artist :"Rels B", duration:"1:50"},
    {id: 7, title: "La prision", artist :"Rels B", duration:"3:19"},
    {id: 8, title: "Yo tengo un angel", artist :"Rels B", duration:"2:49"},
    {id: 9, title: "Love It", artist :"Rels B", duration:"3:09"},
    {id: 10, title: "Caida del cielo", artist :"Rels B", duration:"2:12"},
    {id: 11, title: "Los dias contados", artist :"Rels B", duration:"2:41"},
    {id: 12, title: "que le pasa conmigo?", artist :"Rels B", duration:"2:47"},
  ];

  return (
      <SearchResults songs={searchListSongs}/>
  );
}

export default  SongsMain;
*/