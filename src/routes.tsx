import { createBrowserRouter } from "react-router";
import { Splash } from "./components/Splash";
import { Onboarding } from "./components/Onboarding";
import { Home } from "./components/Home";
import { PolicyDetail } from "./components/PolicyDetail";
import { Amendments } from "./components/Amendments";
import { Updates } from "./components/Updates";
import { EligibilityChecker } from "./components/EligibilityChecker";
import { Profile } from "./components/Profile";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Splash />
  },
  {
    path: "/onboarding",
    element: <Onboarding />
  },
  {
    path: "/app",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "policy/:id",
        element: <PolicyDetail />
      },
      {
        path: "amendments",
        element: <Amendments />
      },
      {
        path: "updates",
        element: <Updates />
      },
      {
        path: "eligibility/:id",
        element: <EligibilityChecker />
      },
      {
        path: "profile",
        element: <Profile />
      }
    ]
  }
]);
