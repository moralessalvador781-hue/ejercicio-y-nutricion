// Listas de Spotify por género, en español e inglés. Se escuchan
// con el reproductor oficial de Spotify: no ocupan espacio en la
// plataforma ni en el teléfono y necesitan internet.
export interface GeneroSpotify {
  genero: string;
  espanol: { id: string; nombre: string };
  ingles: { id: string; nombre: string };
}

export const GENEROS_SPOTIFY: GeneroSpotify[] = [
  { genero: "Bad Bunny", espanol: { id: "37i9dQZF1DX2apWzyECwyZ", nombre: "This Is Bad Bunny" }, ingles: { id: "37i9dQZF1E4CWDuYF7GiUo", nombre: "Radio Bad Bunny" } },
  { genero: "Reguetón", espanol: { id: "37i9dQZF1DWY7IeIP1cdjF", nombre: "Baila Reggaeton" }, ingles: { id: "37i9dQZF1DXdmwx8doFIc0", nombre: "New Year's Reggaeton Party" } },
  { genero: "Trap", espanol: { id: "37i9dQZF1DWUmxBdWX3Pp4", nombre: "TRAPPERZ" }, ingles: { id: "37i9dQZF1EIgeOrwpLEZqp", nombre: "Trap Latino Mix" } },
  { genero: "Pop", espanol: { id: "37i9dQZF1DWSpF87bP6JSF", nombre: "La Lista Pop" }, ingles: { id: "37i9dQZF1DXcBWIGoYBM5M", nombre: "Today's Top Hits" } },
  { genero: "Rock", espanol: { id: "37i9dQZF1DWYN0zdqzbEwl", nombre: "Rock en Español" }, ingles: { id: "37i9dQZF1DWXRqgorJj26U", nombre: "Rock Classics" } },
  { genero: "Electrónica", espanol: { id: "37i9dQZF1DX07RJCJCOYpi", nombre: "mint Latin" }, ingles: { id: "37i9dQZF1DX4dyzvuaRJ0n", nombre: "mint" } },
  { genero: "Electro house", espanol: { id: "3ELgGc5BuFm3IcRKx4XE0w", nombre: "house latino" }, ingles: { id: "37i9dQZF1DX2NwDgVtopq5", nombre: "House Mixing 101" } },
  { genero: "Regional mexicano", espanol: { id: "37i9dQZF1DX905zIRtblN3", nombre: "La Reina: Éxitos de la Música Mexicana" }, ingles: { id: "37i9dQZF1DX1lVhptIYRda", nombre: "Hot Country" } },
  { genero: "Hip hop", espanol: { id: "37i9dQZF1DWVFZbCNivv6B", nombre: "Arena Hip-Hop" }, ingles: { id: "37i9dQZF1DX9oh43oAzkyx", nombre: "Beast Mode Hip-Hop" } },
  { genero: "Salsa", espanol: { id: "37i9dQZF1DWUFmUp1ez7YB", nombre: "Dame Salsa" }, ingles: { id: "37i9dQZF1DX7SeoIaFyTmA", nombre: "Salsa Classics" } },
  { genero: "Banda", espanol: { id: "37i9dQZF1DWX4UAnLC6Pj3", nombre: "Banda 2026" }, ingles: { id: "0rGQV9SJmhkWvY2HzC4lMt", nombre: "Mexican Banda Music" } },
  { genero: "Corridos", espanol: { id: "37i9dQZF1DWWhMyyrqZlaY", nombre: "Corridos Tumbados" }, ingles: { id: "37i9dQZF1DWUuQG5KIiBcn", nombre: "Corridos de Antaño" } },
  { genero: "Clásica / relax", espanol: { id: "37i9dQZF1DWVFeEut75IAL", nombre: "Calming Classical" }, ingles: { id: "37i9dQZF1DWWEJlAGA9gs0", nombre: "Classical Essentials" } },
  { genero: "Entrenamiento", espanol: { id: "37i9dQZF1DWXmQEAjlxGhi", nombre: "Gym Latino" }, ingles: { id: "37i9dQZF1DXdxcBWuJkbcy", nombre: "Gym Hits" } },
];
