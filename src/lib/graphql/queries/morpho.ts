export const MORPHO_MARKET_BORROW_RATE_QUERY = `
  query MorphoMarketBorrowRate($marketId: String!, $chainId: Int!) {
    marketById(marketId: $marketId, chainId: $chainId) {
      marketId
      collateralAsset {
        address
        name
      }
      state {
        dailyBorrowApy
        utilization
      }
    }
  }
`
