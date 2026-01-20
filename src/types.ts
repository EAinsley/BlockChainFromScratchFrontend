export interface BlockData {
  index: number;
  nonce: number;
  payload: string;
  hash: string;
}

export interface BlockchainResponse {
  blocks: BlockData[];
  target: number;
}
