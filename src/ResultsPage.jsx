import React, { useContext } from "react";
import { VoteContext } from "./VoteContext";

export default function ResultsPage() {
  const { votes } = useContext(VoteContext);

  const totalVotes = Object.entries(votes);
  const leading = totalVotes.reduce((max, curr) =>
    curr[1] > max[1] ? curr : max
  )[0];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-yellow-50">
      <h1 className="text-3xl font-bold mb-6">📊 Results Page</h1>

      <ul className="text-lg mb-6">
        {totalVotes.map(([candidate, count]) => (
          <li key={candidate}>
            Candidate {candidate}: <b>{count}</b> votes
          </li>
        ))}
      </ul>

      <h2 className="text-2xl font-bold text-green-700">
        🏆 Leading Candidate: {leading}
      </h2>
    </div>
  );
}
