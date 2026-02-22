const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";
export interface PokemonApiResponse {

  name: string;
  nameWithmissingLetter: string | null;
  missingLetter: string;

}


async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, init);

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `HTTP ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export function getRandomPokemonName(): Promise<PokemonApiResponse> {
  return request<PokemonApiResponse>("poke-api");
}