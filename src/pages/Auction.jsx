
import { useState } from "react";
import { teams as initialTeams } from "../data/teams";
import { players } from "../data/players";
import BidTable from "../components/BidTable";

export default function Auction(){
  const [playerIndex,setPlayerIndex]=useState(0);
  const [teams,setTeams]=useState(initialTeams);
  const [currentBid,setCurrentBid]=useState(players[0].base);
  const [bids,setBids]=useState([]);
  const [winner,setWinner]=useState(null);

  const player=players[playerIndex];

  const placeBid=(team)=>{
    if(team.purse < currentBid) return;
    const nextBid=currentBid+500000;
    setBids([...bids,{team:team.id,amount:nextBid}]);
    setCurrentBid(nextBid);
    setWinner(team.id);
  };

  const sellPlayer=()=>{
    setTeams(teams.map(t=>t.id===winner?{...t,purse:t.purse-currentBid}:t));
    setBids([]);
    setPlayerIndex(playerIndex+1);
    setCurrentBid(players[playerIndex+1]?.base || 0);
    setWinner(null);
  };

  if(!player) return <p className="text-center mt-10 text-xl">Auction Completed</p>;

  return(
    <div className="min-h-screen bg-slate-50 p-6">
      <h1 className="text-3xl font-bold mb-6">IPL Auction Room</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* PLAYER */}
        <div className="bg-white rounded-xl shadow p-4">
          <img src={player.image} className="rounded mb-3"/>
          <h2 className="text-xl font-semibold">{player.name}</h2>
          <p className="text-gray-500">{player.role}</p>
          <p className="mt-2">Base Price: ₹{(player.base/100000).toFixed(1)} Cr</p>
        </div>

        {/* BIDDING */}
        <div className="bg-white rounded-xl shadow p-4 lg:col-span-2">
          <p className="text-sm text-gray-500">Current Bid</p>
          <p className="text-3xl font-bold mb-4">₹{(currentBid/100000).toFixed(1)} Cr</p>

          <div className="grid md:grid-cols-3 gap-3">
            {teams.map(t=>(
              <button
                key={t.id}
                onClick={()=>placeBid(t)}
                disabled={t.purse < currentBid}
                className="py-2 rounded bg-orange-500 text-white disabled:bg-gray-300"
              >
                {t.id} Bid
              </button>
            ))}
          </div>

          <BidTable bids={bids}/>

          {winner && (
            <button
              onClick={sellPlayer}
              className="mt-4 w-full bg-green-600 text-white py-2 rounded"
            >
              Sell to {winner}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
