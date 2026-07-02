import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";
import ThemeProvider from "./components/ThemeProvider";
import CreateContextPro from "./hooks/CreateContextPro";
import "./i18n";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <BrowserRouter>
        <CreateContextPro>
          <App />
        </CreateContextPro>
      </BrowserRouter>
    </ThemeProvider>
  </QueryClientProvider>,
);
