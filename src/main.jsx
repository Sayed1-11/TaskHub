import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router-dom";
import { router } from './Routers/Routers.jsx';
import AuthProviders from './providers/AuthProviders.jsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

console.log("DEBUG: MAIN.JSX STARTING");
console.log("DEBUG: Router object:", router);

// Initialize Stripe
const stripePromise = loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx');

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

try {
  const rootElement = document.getElementById('root');
  if (!rootElement) throw new Error("Root element not found!");
  
  createRoot(rootElement).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <AuthProviders>
          <Elements stripe={stripePromise}>
            <RouterProvider router={router} />
          </Elements>
        </AuthProviders>
      </QueryClientProvider>
    </StrictMode>
  )
  console.log("DEBUG: Render call finished");
} catch (error) {
  console.error("CRITICAL RENDER ERROR:", error);
}