import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import HashPage from "./pages/Hash";
import BlockPage from "./pages/Block";
import BlockchainPage from "./pages/BlockChain";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/hash" element={<HashPage />} />
          <Route path="/block" element={<BlockPage />} />
          <Route path="/blockchain" element={<BlockchainPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
