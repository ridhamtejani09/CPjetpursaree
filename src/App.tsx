import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Categories from "./pages/Categories";
import Manufacturers from "./pages/Manufacturers";
import Exports from "./pages/Exports";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CategoryDetail from "./pages/CategoryDetail";
import Collections from "./pages/Collections";
import CollectionDetail from "./pages/CollectionDetail";
import ManufacturerDetail from "./pages/ManufacturerDetail";
import ProductDetail from "./pages/ProductDetail";
import { InquiryForm, QuoteForm, ExportRegister, ExportQuote, ManufacturerJoin, CustomOrder, ContactSupport, ManufacturersLearn } from "./pages/Forms";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import ShippingInfo from "./pages/ShippingInfo";
import ExportsGuidelines from "./pages/ExportsGuidelines";
import PlanVisit from "./pages/PlanVisit";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/categories/:slug" element={<CategoryDetail />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/collections/:id" element={<CollectionDetail />} />
              <Route path="/manufacturers" element={<Manufacturers />} />
              <Route path="/manufacturers/:id" element={<ManufacturerDetail />} />
              <Route path="/manufacturers/join" element={<ManufacturerJoin />} />
              <Route path="/manufacturers/learn" element={<ManufacturersLearn />} />
              <Route path="/exports" element={<Exports />} />
              <Route path="/exports/guidelines" element={<ExportsGuidelines />} />
              <Route path="/exports/register" element={<ExportRegister />} />
              <Route path="/exports/quote" element={<ExportQuote />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/products/:id/inquiry" element={<InquiryForm />} />
              <Route path="/products/:id/quote" element={<QuoteForm />} />
              <Route path="/custom-order" element={<CustomOrder />} />
              <Route path="/contact-support" element={<ContactSupport />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/shipping" element={<ShippingInfo />} />
              <Route path="/plan-visit" element={<PlanVisit />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
