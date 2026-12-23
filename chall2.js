const gameEVents = new Map([
     [17,'Goal'],
     [36,'Subsititution'],
     [47,'Goal'],
     [64,'Yellow Card'],
     [70,'Red Card']
])

console.log(gameEVents.values());
const events = new Set(gameEvents.values());
console.log(events);
gameEvents.delete(64);
//3.
console.log(`An event happened on average,every ${gameEvents.size} minutes`);
const time = [...gameEvents.keys()].pop();
console.log(time);
console.log(`An event happened on average , every ${time/gameEvents.size} minutes`);
for(const [min, event] of gameEvents){
    const half = min <=45 ? 'First' :'Second';
     console.log(`${half} ${min}:${event}`);
}