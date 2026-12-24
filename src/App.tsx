import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteSummary, setQuoteSummary] = useState("");

  const handleOpenQuote = (summary = "") => {
    setQuoteSummary(summary);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f6] text-slate-950">
      <Navbar onOpenQuote={() => handleOpenQuote()} />
      <main className="flex-1">
        <HomePage
          quoteOpen={quoteOpen}
          quoteSummary={quoteSummary}
          onOpenQuote={handleOpenQuote}
          onCloseQuote={() => setQuoteOpen(false)}
        />
      </main>
      <Footer />
    </div>
  );
}