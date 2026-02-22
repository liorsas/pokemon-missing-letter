import { Routes, Route, Navigate } from "react-router-dom";
import PokemonPage from "../../pages/PokemonPage";
import { AppLayout } from "../../layouts/AppLayout";

export function AppRouter() {
  return (
      <Routes>

<Route element={<AppLayout />}>
            <Route path="/home" element={<PokemonPage />} />
          </Route>

      </Routes>

      
  );
}
