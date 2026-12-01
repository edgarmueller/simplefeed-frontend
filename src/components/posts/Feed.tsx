import { Link, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router";
import { fetchFeed } from "../../api/posts";
import { InfiniteScroll } from "../common/InfiniteScroll";
import { Post } from "./Post";

export const Feed = () => {
  return (
    <InfiniteScroll queryKey={["feed"]} fetchPage={fetchFeed}>
      {(posts) =>
        posts.length === 0 ? (
          <Text fontStyle="italic" color="fg.muted" textAlign="center" paddingBlock={8}>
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
  );
};
