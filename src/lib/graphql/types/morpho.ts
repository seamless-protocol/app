/**
 * Morpho GraphQL types
 */

export interface MorphoMarketData {
  marketId: string
  collateralAsset: {
    address: string
    name: string
  }
  state: {
    dailyBorrowApy: number | null
    utilization: number
  }
}

export interface MorphoMarketBorrowRateResponse {
  marketById?: MorphoMarketData | null
}
