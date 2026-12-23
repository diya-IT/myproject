'use strict';
const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',

  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Gnarby',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],

  score: '4:0',

  scored: [
    'Lewandowski',
    'Gnarby',
    'Lewandowski',
    'Hummels',
  ],

  date: 'Nov 9th, 2037',

  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};
const [ players1 , players2] = game.players;
console.log(players1,players2);
const [gk,...fieldPLayers] = players1;
console.log(gk,fieldPLayers);
const allPLayers = [...players1,...players2];
console.log(allPLayers);
const {
     odds : {team1, x:draw ,team2},
} = game;
console.log(team1,draw,team2);
const printGoals = function(...names){
  console.log(names);
  console.log(`${names.length} goals were scored`);
}
printGoals('Davis','Peter','Pratik');
printGoals('Davis','Parker','Pratik','Diya');
printGoals(...game.scored);
team1 < team2  && console.log("'Team1 is more likelybto win");
const players = [...game.scored,...players1];
console.log(players);
for ( const p of players) console.log(p);
for ( const p of players.entries()) console.log(p);
for (const p of players.entries()){
     console.log(`${p[0] + 1 }:${p[1]}`);
}
//this is the short one 
for ( const [i,e1] of players.entries()){
     console.log(`${i+1 }:${e1}`);
}
const users = [{name1:'Jonas',email:'hello@gmail.com'}];
console.log(users[0]?.name1 ?? 'Users array emnpty');
const rest = new Map();
rest.set('name','Itialian');
rest.set(1,'Firenze Itlay');
console.log(rest.set(2,'Libson,Portugal'));
rest.set('open',11).set('close',23).set('true','We are opem:D');
console.log(rest.get('name'));
console.log(rest.get(true));


//maps
const question = new Map([['question','What is the best'],[1,'C'],[2,'Java'],[3,'C++'],['correct',0]]);
console.log(question);
for (const [key,value] of question){
     if(typeof key === 'number') console.log(`Answer ${key}:${value}`);
}
const answer = Number(prompt('Your answer'));
console.log(answer);
 const value = question.get('correct');
answer < value && console.log(`value is more that is prompt ${answer}`)
//converting map into the array 
console.log([...question]);
console.log(question.entries());
console.log(question.keys());