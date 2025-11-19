import { http } from 'wagmi'
import { createConfig } from 'wagmi'
import { worldchain } from './chains'

export const config = createConfig({
  chains: [worldchain],
  transports: {
    [worldchain.id]: http('https://worldchain-mainnet.g.alchemy.com/v2/WEgIDU-XzF-u-JEolqSqGY5Ci_VhBeHN'),
  },
}) 