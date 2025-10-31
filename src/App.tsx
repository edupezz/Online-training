import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material";
import { AuthContextProvider } from "./context/AuthContext";
import GlobalStyle from "./styles/globalStyles";
import AppRouter from "./routes";
import { KeirusTheme } from "./styles/Theme";
import { ToastContainer } from "react-toastify";
import { QueryClient, QueryClientProvider } from "react-query";
import { ReactQueryDevtools } from "react-query/devtools";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={KeirusTheme}>
        <ReactQueryDevtools />
        <ToastContainer
          position="top-right"
          autoClose={4000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
        <GlobalStyle />
        <BrowserRouter>
          <AuthContextProvider>
            <AppRouter />
          </AuthContextProvider>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
