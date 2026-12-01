import { Badge } from '@chakra-ui/react'
import { MdRssFeed } from 'react-icons/md'

/** Marks automated accounts, such as news channels. */
export const BotBadge = () => (
  <Badge colorPalette="gray" variant="outline" size="sm" textTransform="uppercase" letterSpacing="wider" title="An automated account that posts news">
    <MdRssFeed />
    Channel
  </Badge>
)
