const prompt = require("prompt-sync")();

let taxis = [
  { id: 1, position: 5, available: true, timeRemaining: 0, totalRides: 0 },
  { id: 2, position: 12, available: true, timeRemaining: 0, totalRides: 0 },
  { id: 3, position: 20, available: true, timeRemaining: 0, totalRides: 0 }
];

let requests = [
  { reqId: 1, position: 10, duration: 3 },
  { reqId: 2, position: 3, duration: 4 },
  { reqId: 3, position: 18, duration: 2 },
  { reqId: 4, position: 7, duration: 5 }
];


let waitingQueue=[];





function findNearestTaxi(pos) {
  const available = taxis.filter(t => t.available);
  if (available.length === 0) return null;

  let best = available[0];
  let bestDist = Math.abs(best.position - pos);

  for (let t of available) {
    const d = Math.abs(t.position - pos);
    if (d < bestDist) {
      best = t;
      bestDist = d;
    }
  }
  return best;
}

findNearestTaxi()



function clculdisp(){
const request = requests[0];   

const taxi = findNearestTaxi(request.position);
if (!taxi) {
  console.log("not despo");
  waitingQueue.push(request);
  return;
} else {
  taxi.available = false;
  taxi.timeRemaining = request.duration;
  console.log(`Taxi ${taxi.id} assigned — duration ${taxi.timeRemaining} minutes`);

  
  const interval = setInterval(() => {
    taxi.timeRemaining--;
    console.log(`Taxi ${taxi.id} — remaining time: ${taxi.timeRemaining}`);

    if (taxi.timeRemaining <= 0) {
      taxi.available = true;
      taxi.position = request.position;  
      taxi.totalRides++;
      console.log(`Taxi ${taxi.id} ride finished! totalRides: ${taxi.totalRides}`);
      clearInterval(interval);
    }
  }, 100);
}
}
clculdisp()

function GererAttend(){


 


}






function GenereStatistique(){

const taxi = requests[0];
const tax=taxis[1]

tax.totalRides++

 console.log(`Taxi ${tax.id} position final: ${taxi.position} totalRides: ${tax.totalRides}`);

}


GenereStatistique()
