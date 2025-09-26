/* eslint-disable @typescript-eslint/strict-boolean-expressions */
/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable @typescript-eslint/no-unnecessary-condition */
/* eslint-disable no-useless-constructor */
import { useGetUnreadMessagesApi } from "./get-messages";
import { useMarkAsReadApi } from "./mark-as-read";

class UserMessagesRepositorySingleton {
  private static instance: UserMessagesRepositorySingleton;

  private constructor() {}

  static getInstance(): UserMessagesRepositorySingleton {
    if (!UserMessagesRepositorySingleton.instance) {
      UserMessagesRepositorySingleton.instance =
        new UserMessagesRepositorySingleton();
    }
    return UserMessagesRepositorySingleton.instance;
  }

  useGetUnreadMessagesApi = useGetUnreadMessagesApi;
  useMarkAsReadApi = useMarkAsReadApi;
}

export const UserMessagesRepository =
  UserMessagesRepositorySingleton.getInstance();
