export interface PaperPosition {
  mint: string;
  symbol: string;
  tokens: number;
  costSol: number;
  [key: string]: unknown;
}

export interface PaperBook {
  cashSol: number;
  startSol: number;
  positions: Record<string, PaperPosition>;
  trades: Record<string, unknown>[];
  [key: string]: unknown;
}

export declare function checkBook(book: unknown): PaperBook;
export declare function newBook(startSol?: number): PaperBook;
export declare function applyBuy(book: PaperBook, trade: { mint: string; symbol: string; solIn: number; tokensOut: number; time?: number; impact?: number }): PaperBook;
export declare function applySell(book: PaperBook, trade: { mint: string; tokensIn: number; solOut: number; time?: number; impact?: number }): PaperBook;
export declare function valuation(book: PaperBook, values?: Map<string, number>): Record<string, unknown>;
export declare function findPosition(book: PaperBook, query: string): PaperPosition | undefined;
export declare function quote(inputMint: string, outputMint: string, amountRaw: number | string, slippageBps?: number): Promise<Record<string, unknown>>;
export declare function tokenPrices(mints: string[]): Promise<Map<string, number>>;
export declare function symbolOf(mint: string, fetchImpl?: typeof fetch): Promise<string>;
export declare function resolveSymbol(fresh: string | null | undefined, existing: string | null | undefined, mint: string): string;
