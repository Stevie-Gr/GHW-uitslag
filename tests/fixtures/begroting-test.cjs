/* Verzonnen testbedragen; geen echte begroting. */
const rows=[
 ['Winterserie',10,'serie'],['Voorjaarsserie',10,'serie'],['Spui koppel 1',10,'koppel','Spui'],['Spui koppel 2',10,'koppel','Spui'],['Spui individueel',10,'solo','Spui'],
 ['Vakantiewedstrijd 1',10,'solo'],['Vakantiewedstrijd 2',10,'solo'],['Vakantiewedstrijd 3',10,'solo'],['Vakantiewedstrijd 4',10,'solo'],['Vakantiewedstrijd 5',10,'solo'],
 ['Herfstserie',10,'serie'],['Kerstserie',10,'serie'],['Boerengat koppel 1',10,'koppel','Boerengat'],['Boerengat koppel 2',10,'koppel','Boerengat'],['Boerengat koppel 3',10,'koppel','Boerengat'],
 ['Wantij koppel',10,'koppel','Wantij'],['Kanaal van steenenhoek individueel',10,'solo','Kanaal van Steenenhoek'],['Maas bij Lith',10,'','Maas bij Lith'],['Bergse Maas Koppel',10,'koppel','Bergse Maas'],
 ['Kanaal door Voorne gescheiden koppel',10,'gescheiden_koppel','Kanaal door Voorne'],['Kanaal door Voorne gescheiden koppel',10,'gescheiden_koppel','Kanaal door Voorne'],['Blinde koppel',10,'koppel'],
 ['Nachtmarathon',10,''],['Jeugddag',10,''],['Noord-Holland Cup',10,''],['C. Orgers Bokaal',10,''],['Kreekcup',10,''],['Sint Nicolaaswedstrijd',10,''],
 ['Inkt/papier',10,'expense'],['Toeters en weegschalen',10,'expense'],['Kanjercompetitie',10,''],['Vergunning Noord-Holland Markervaart',10,'expense'],['Vergunning Kinselmeer',10,'expense']
].map(([title,euro,form,water])=>({title,planned:euro*100,form,water:water||''}));
rows.budget=100000;
module.exports=rows;
