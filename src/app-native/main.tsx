import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider } from "@/contexts/LanguageContext";
import NativeApp from "./NativeApp";
import "@/index.css";

// Entry of the Google Play app (Capacitor). Its files ship inside the app
// (dist-app, built by vite.app.config.ts); only data comes from the network.
const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <NativeApp />
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>,
);
