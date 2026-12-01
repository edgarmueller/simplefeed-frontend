import { Text } from "@chakra-ui/react";

/** The nameplate, set like a newspaper's. */
export const Logo = ({ inversed = false }) => (
  <Text
    as="div"
    textAlign="center"
    fontSize={{ base: "3xl", md: "4xl" }}
    fontWeight="800"
    letterSpacing="-0.02em"
    lineHeight="1"
    color={inversed ? "fg.inverted" : "fg"}
  >
    SimpleFeed
  </Text>
);
