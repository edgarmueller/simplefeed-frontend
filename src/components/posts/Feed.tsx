import { Box, Flex, Heading, Link, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router";
import { fetchFeed } from "../../api/posts";
import { useUserStore } from "../../stores/useUserStore";
import { InfiniteScroll } from "../common/InfiniteScroll";
import { Post } from "./Post";
import { newsprint, serif } from "./newsprint";

const today = () =>
  new Date().toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });

/** The nameplate at the top of the front page, with the date and who the edition is for. */
const Masthead = () => {
  const { user } = useUserStore();
  return (
    <Box as="header" textAlign="center" marginBottom={1}>
      <Heading
        as="h1"
        fontFamily="'UnifrakturMaguntia', 'Old English Text MT', serif"
        fontWeight="normal"
        fontSize={{ base: "4xl", md: "5xl" }}
        lineHeight="1"
        paddingBlock={2}
      >
        The Daily Feed
      </Heading>
      <Flex
        justify="space-between"
        gap={2}
        borderBlock="1px solid"
        borderColor="fg"
        boxShadow="0 3px 0 -2px var(--chakra-colors-fg)"
        paddingBlock={1}
        marginBottom={1}
        fontFamily={serif}
        fontSize="xs"
        fontStyle="italic"
      >
        <Text>{today()}</Text>
        {user?.firstName ? <Text>Edition for {user.firstName}</Text> : null}
      </Flex>
    </Box>
  );
};

export const Feed = () => {
  return (
    <Box bg={newsprint} color="fg" paddingInline={{ base: 3, md: 6 }} paddingBlock={4} borderWidth="1px" borderColor="border" boxShadow="sm">
      <Masthead />
      <InfiniteScroll queryKey={["feed"]} fetchPage={fetchFeed}>
        {(posts) =>
          posts.length === 0 ? (
            <Text fontFamily={serif} fontStyle="italic" color="fg.muted" textAlign="center" paddingBlock={8}>
              No news is good news, but a paper needs stories.{" "}
              <Link asChild color="fg" textDecoration="underline">
                <RouterLink to="/channels">Subscribe to a channel</RouterLink>
              </Link>{" "}
              to fill this one.
            </Text>
          ) : (
            <div>
              {posts.map((post, index) => <Post key={post.id} post={post} lead={index === 0} />)}
            </div>
          )
        }
      </InfiniteScroll>
    </Box>
  );
};
