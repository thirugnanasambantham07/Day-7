import React, { useContext } from "react";
import { VoteContext } from "./VoteContext";

export default function VotingPage() {
  const { votes, addVote } = useContext(VoteContext);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-50">
      <h1 className="text-3xl font-bold mb-6">🗳 Voting Page</h1>

      {Object.keys(votes).map((candidate) => (
        <div key={candidate} className="flex items-center space-x-4 mb-4">
          <span className="text-xl font-semibold">Candidate {candidate}</span>
          <button
            onClick={() => addVote(candidate)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Vote
          </button>
        </div>
      ))}
    </div>
  );
}
