import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import { AppLayout } from "./components/app-layout";
import { AdminMenuPage } from "./features/admin";
import { LoginPage } from "./features/auth/components/login-page";
import { OnlyGuestRoute } from "./features/auth/components/only-guest-route";
import { ProtectedRoute } from "./features/auth/components/protected-route";
import { UserRole } from "./features/auth/types";
import { BoardMemberPage } from "./features/board-member";
import { ManageCandidatesPage } from "./features/candidates/components";
import { ConstituenciesListView } from "./features/constituencies/components";
import { ManageBoardsPage } from "./features/election-boards/components";
import { OnlyRoleProtectedRoute } from "./features/roles/components/only-role-route";
import { RolesPage } from "./features/roles/components/roles-page";
import { VotingPage } from "./features/votes";
import { VotingCardsPage } from "./features/voting-cards";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "login",
        element: (
          <OnlyGuestRoute>
            <LoginPage />
          </OnlyGuestRoute>
        ),
      },
      {
        index: true,
        element: (
          <ProtectedRoute>
            <RolesPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "voting-cards",
        element: (
          <OnlyRoleProtectedRoute role={UserRole.Voter}>
            <VotingCardsPage />
          </OnlyRoleProtectedRoute>
        ),
      },
      {
        path: "voting-cards/:id",
        element: (
          <OnlyRoleProtectedRoute role={UserRole.Voter}>
            <VotingPage />
          </OnlyRoleProtectedRoute>
        ),
      },
      {
        path: "admin",
        element: (
          <OnlyRoleProtectedRoute role={UserRole.Administrator}>
            <AdminMenuPage />
          </OnlyRoleProtectedRoute>
        ),
      },
      {
        path: "board-member",
        element: (
          <OnlyRoleProtectedRoute role={UserRole.BoardMember}>
            <BoardMemberPage />
          </OnlyRoleProtectedRoute>
        ),
      },
      {
        path: "candidates",
        element: (
          <OnlyRoleProtectedRoute role={UserRole.BoardMember}>
            <ManageCandidatesPage />
          </OnlyRoleProtectedRoute>
        ),
      },
      {
        path: "election-boards",
        element: (
          <OnlyRoleProtectedRoute role={UserRole.Administrator}>
            <ManageBoardsPage />
          </OnlyRoleProtectedRoute>
        ),
      },
      {
        path: "constituencies/:id",
        element: (
          <OnlyRoleProtectedRoute role={UserRole.Administrator}>
            <ConstituenciesListView />
          </OnlyRoleProtectedRoute>
        ),
      },
    ],
  },
]);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

export default App;
