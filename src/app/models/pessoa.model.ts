export class PessoaModel {}
export interface Pessoa {
  cpf: string,
  altura: "1,77",
  bairro: string,
  celular: number,
  cep: number,
  cidade: string,
  cor: string
  data_nasc: number,
  email: string,
  endereco: string,
  estado: string,
  idade: number,
  mae: string,
  nome: string,
  numero: number,
  pai: string,
  peso: number,
  rg: number,
  senha: string,
  sexo: string,
  signo: string,
  telefone_fixo: number,
  tipo_sanguineo: string,
  links: any[]
}
export interface PessoaResponse {
  items: Pessoa[];
  hasMore: boolean;
  limit: number;
  offset: number;
  count: number;
  links: any[];
}