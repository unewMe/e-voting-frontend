import React from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { VotingCardsRepository } from "./api";

export const VotingCardsPage: React.FC = () => {
  const { data: votingCards, isLoading } =
    VotingCardsRepository.useGetVotingCardsApi();
  if (isLoading) {
    return <div>Ładowanie...</div>;
  }
  return (
    <div className="flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold">Głosowania</h1>
      <p className="mt-2 text-center text-gray-600">
        Jeżeli nie masz dostępu do głosowania, skontaktuj się z lokalem komisji
        wyborczej.
      </p>
      <div className="mt-6 flex flex-col gap-4">
        {votingCards?.length === 0 && <div>Brak kart do głosowania</div>}
        {votingCards?.map((votingCard) =>
          votingCard.hasVoted ? (
            <div className="group relative" key={votingCard.id}>
              <Button disabled={true}>{votingCard.title}</Button>
              <div className="absolute bottom-full mb-2 hidden w-max rounded bg-gray-700 p-2 text-sm text-white group-hover:block">
                Już głosowałeś
              </div>
            </div>
          ) : (
            <Button variant="destructive">
              <Link to={`/voting-cards/${votingCard.id}`} key={votingCard.id}>
                {votingCard.title}
              </Link>
            </Button>
          ),
        )}
      </div>
    </div>
  );
};
