export interface Depositor {
  inn: string;
  name: string;
  address: string;
  phone: string;
}

export type CreateDepositorRequest = Depositor;
