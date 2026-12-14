export interface Product {
  id: string;
  name: string;
  done: boolean;
  household_id: string | null;
  profiles: { nome: string } | null;
}

export interface Household {
  id: string;
  nome: string;
  invite_code: string;
  created_by: string;
}


