/** Formato resumido da resposta do WeatherAPI (RapidAPI). */
export interface RespostaClima {
  location: { name: string };
  current: { temp_c: number; condition: { text: string } };
}

export interface Clima {
  cidade: string;
  temperatura: number;
  condicao: string;
}
