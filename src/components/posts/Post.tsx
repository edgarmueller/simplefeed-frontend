import { Box, Button, Flex, Image, Link, Text } from "@chakra-ui/react";
import { isEqual } from "lodash";
import { memo, useState } from "react";
import { BiTrash } from "react-icons/bi";
import Markdown, { type Components } from 'react-markdown';
import { Link as RouterLink } from "react-router";
import YouTube from "react-youtube";
import { deletePost } from "../../api/posts";
import { Post as PostEntity } from "../../model/domain.interface";
import { formatTimeAgo } from "../../lib/time-ago";
import { LikeButton } from "./LikeButton";
import { useUserStore } from "../../stores/useUserStore";
import { useMutation } from "@tanstack/react-query";
import { kicker, serif } from "./newsprint";

// posts link out a lot, e.g. channels' news stories; keep the feed open
const markdownComponents: Components = {
  a: ({ node: _node, ...props }) => (
    <Link {...props} target="_blank" rel="noopener noreferrer" color="inherit" textDecoration="none" _hover={{ textDecoration: "underline" }} />
  ),
  p: ({ node: _node, ...props }) => <Text {...props} />,
}

/**
 * Channel posts are a linked title, an optional summary and a line about
 * the source, e.g. points, comments and the domain. They're set like a
 * newspaper story: a serif headline, a short deck and a small source line.
 */
const channelPostStyles = {
  fontFamily: serif,
  fontSize: "sm",
  lineHeight: "1.45",
  "& > p + p": { marginTop: 1 },
  "& > p:first-of-type": {
    fontSize: "lg",
    fontWeight: "bold",
    lineHeight: "1.2",
    letterSpacing: "-0.01em",
    textWrap: "balance",
  },
  "& > p:first-of-type strong": { fontWeight: "inherit" },
  "& > p:not(:first-of-type):last-of-type": {
    fontFamily: "body",
    fontSize: "xs",
    color: "fg.muted",
  },
  "& > p:not(:first-of-type):last-of-type a": { color: "fg.muted", textDecoration: "underline" },
} as const;

/** The top story is set bigger, with a drop cap opening its summary. */
const leadChannelPostStyles = {
  ...channelPostStyles,
  fontSize: "md",
  "& > p:first-of-type": {
    ...channelPostStyles["& > p:first-of-type"],
    fontSize: { base: "2xl", md: "3xl" },
    lineHeight: "1.1",
    marginBottom: 2,
  },
  "& > p:nth-of-type(2):not(:last-of-type)::first-letter": {
    float: "left",
    fontSize: "3.1em",
    lineHeight: "0.85",
    fontWeight: "bold",
    paddingTop: "0.08em",
    paddingRight: "0.08em",
  },
} as const;

const userPostStyles = {
  fontFamily: serif,
  fontSize: "md",
  lineHeight: "1.5",
  "& > p + p": { marginTop: 2 },
} as const;

type PostHeaderProps = {
  author: {
    username: string;
    imageUrl: string;
    firstName: string;
    lastName: string;
    isBot?: boolean;
  }
  postedTo?: {
    username: string;
    firstName: string;
    lastName: string;
  }
  createdAt: string;
}

/** A newspaper-style kicker: who it's from, in small capitals, and when. */
function PostHeader({ createdAt, author, postedTo: target }: PostHeaderProps) {
  // posts on one's own feed are "posted to" the author as well
  const postedTo = target && target.username !== author.username ? target : undefined
  return (
    <Text fontSize="2xs" textTransform="uppercase" letterSpacing="wider" color="fg.muted" marginBottom={0.5}>
      <Link asChild fontWeight="bold" color={kicker}>
        <RouterLink to={`/users/${author.username}`}>
          {author.firstName} {author.lastName}
        </RouterLink>
      </Link>
      {postedTo && (
        <>
          {" to "}
          <Link asChild fontWeight="bold" color={kicker}>
            <RouterLink to={`/users/${postedTo.username}`}>
              {postedTo.firstName} {postedTo.lastName}
            </RouterLink>
          </Link>
        </>
      )}
      {author.isBot ? <>{" · "}<span title="An automated account that posts news">Channel</span></> : null}
      {" · "}
      {formatTimeAgo(createdAt)}
    </Text>
  )
}

export interface PostProps {
  post: PostEntity;
  /** Whether this is the top story, set bigger than the rest. */
  lead?: boolean;
}

const Post = memo(({ post, lead = false }: PostProps) => {
  const { user, setUser } = useUserStore();
  const [isVisible, setVisible] = useState(true);
  const deletePostMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      setVisible(false);
      if (user) {
        setUser({ ...user, nrOfPosts: user?.nrOfPosts - 1 });
      }
    }
  });

  const bodyStyles = post.author.isBot ? (lead ? leadChannelPostStyles : channelPostStyles) : userPostStyles;

  return isVisible ? (
    <Box
      as="article"
      paddingBlock={lead ? 3 : 2.5}
      borderTopWidth={lead ? 0 : "1px"}
      borderBottomWidth={lead ? "2px" : 0}
      borderColor={lead ? "fg" : "border"}
      marginBottom={lead ? 1 : 0}
    >
      <PostHeader author={post.author} postedTo={post.postedTo} createdAt={post.createdAt} />
      <Flex gap={3} alignItems="flex-end">
        <Box flex="1" minWidth={0} css={bodyStyles}>
          <Markdown components={markdownComponents}>{post.body}</Markdown>
        </Box>
        <Flex gap={0} flexShrink={0} marginEnd={-2} marginBottom={-1}>
          <LikeButton post={post} userId={user?.id} />
          {post.author.id === user?.id && (
            <Button
              size="2xs"
              variant="ghost"
              color="fg.muted"
              title="Delete"
              aria-label="Delete"
              onClick={() => deletePostMutation.mutate(post.id)}
            >
              <BiTrash />
            </Button>
          )}
        </Flex>
      </Flex>
      {(post.attachments || [])
        .filter((attachment) => attachment.type === "video")
        .map((attachment) => (
          <Box key={attachment.url} marginTop={2}>
            <YouTube
              className="youtubeContainer"
              videoId={attachment.url
                ?.split("&")[0]
                .substring(attachment.url.indexOf("v=") + 2)}
            />
          </Box>
        ))}
      {(post.attachments || [])
        .filter((attachment) => attachment.type === "image")
        .map((attachment) => (
          <Image key={attachment.url} src={attachment.url} alt="" marginTop={2} maxHeight="sm" width="100%" objectFit="cover" filter="grayscale(0.15)" />
        ))}
    </Box>
  ) : null;
}, isEqual);
Post.displayName = "Post";
export { Post };
