import React from "react";
import { Link } from "react-router-dom";

import { NotImplementedButton } from "@/components/not-impl-button";
import { Button } from "@/components/ui/button";

import { UserMessagesRepository } from "../user-messages/api";
import { AlertGreen } from "../user-messages/components/alert-green";
import { AlertRed } from "../user-messages/components/alert-red";

export const AdminMenuPage: React.FC = () => {
  const { data } = UserMessagesRepository.useGetUnreadMessagesApi();
  const { mutateAsync } = UserMessagesRepository.useMarkAsReadApi();
  return (
    <div className="flex flex-col items-center gap-4 p-8">
      {(data ?? []).map((message) =>
        message.isDangerous ? (
          <AlertRed
            key={message.id}
            message={message.message}
            onClose={() => mutateAsync(message.id)}
          />
        ) : (
          <AlertGreen
            key={message.id}
            message={message.message}
            onClose={() => mutateAsync(message.id)}
          />
        ),
      )}
      <h1 className="text-2xl font-bold">Wybierz obszar zarządzania</h1>
      <div className="mt-6 flex flex-row gap-4">
        <Button variant="destructive">
          <Link to={`/election-boards`}>Komisje Wyborcze</Link>
        </Button>
        <NotImplementedButton label="inne" />
      </div>
    </div>
  );
};
