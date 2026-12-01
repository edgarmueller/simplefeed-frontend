import { Alert, Badge, Box, Flex, Grid, Link, Stack, Text } from "@chakra-ui/react";
import { ReactNode } from "react";
import { BiBell, BiChat, BiCog } from "react-icons/bi";
import { FiLogOut, FiSearch } from "react-icons/fi";
import { MdOutlineFeed, MdRssFeed } from "react-icons/md";
import { Link as RouterLink } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { useUser } from "../../hooks/useUser";
import { Logo } from "./Logo";
import { UserDetail } from "../users/UserDetail";
import { getUnreadCount, useChatStore } from "../../stores/useChatStore";
import { getUnreadNotifications, useNotificationsStore } from "../../stores/useNotificationsStore";
import { useUserStore } from "../../stores/useUserStore";

const navLinkStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: 2,
  fontSize: "sm",
  fontWeight: "semibold",
  textTransform: "uppercase",
  letterSpacing: "wider",
  color: "fg.muted",
  _hover: { color: "fg", textDecoration: "none" },
} as const;

const NavLink = ({ to, icon, children }: { to: string; icon: ReactNode; children: ReactNode }) => (
  <Link asChild {...navLinkStyle}>
    <RouterLink to={to}>
      {icon}
      {children}
    </RouterLink>
  </Link>
);

const today = () =>
  new Date().toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });

/** The nameplate and, between rules, the date and who this edition is for. */
const Masthead = ({ firstName }: { firstName?: string }) => (
  <Box as="header" paddingInline={{ base: 4, md: 8 }} paddingTop={5}>
    <Logo />
    <Flex
      justify="space-between"
      gap={2}
      marginTop={3}
      borderBlock="1px solid"
      borderColor="fg"
      boxShadow="0 3px 0 -2px var(--chakra-colors-fg)"
      paddingBlock={1}
      fontSize="xs"
      fontStyle="italic"
    >
      <Text>{today()}</Text>
      {firstName ? <Text>Edition for {firstName}</Text> : null}
    </Flex>
  </Box>
);

const CountBadge = ({ count }: { count: number }) =>
  count === 0 ? null : (
    <Badge colorPalette="red" variant="solid" size="sm">
      {count}
    </Badge>
  );

export const Layout = ({ children }: { children?: ReactNode }) => {
  const { hasError, error } = useUser();
  const { user } = useUserStore();
  const unreadChatMessages = useChatStore((s) => getUnreadCount(s)(user?.id))
  const unreadNotifications = useNotificationsStore((s) => getUnreadNotifications(s).length)
  const { logout } = useAuth();
  return (
    <Grid
      templateColumns="minmax(12rem, 20%) 1fr"
      templateRows="auto 1fr auto"
      minHeight="100vh"
      columnGap={8}
      rowGap={6}
    >
      <Box gridColumn="1 / -1">
        <Masthead firstName={user?.firstName} />
      </Box>
      <Box paddingStart={{ base: 4, md: 8 }} borderEndWidth="1px" borderColor="border">
        <Stack as="nav" gap={3} align="flex-start" position="sticky" top={4}>
          <RouterLink to={`/users/${user?.username}`}>
            <UserDetail small user={user} />
          </RouterLink>
          <NavLink to="/feed" icon={<MdOutlineFeed />}>Feed</NavLink>
          <NavLink to="/channels" icon={<MdRssFeed />}>Channels</NavLink>
          <NavLink to="/search" icon={<FiSearch />}>Search</NavLink>
          <NavLink to="/chat" icon={<BiChat />}>
            Chat <CountBadge count={unreadChatMessages} />
          </NavLink>
          <NavLink to="/notifications" icon={<BiBell />}>
            Notifications <CountBadge count={unreadNotifications} />
          </NavLink>
          <NavLink to="/settings" icon={<BiCog />}>Settings</NavLink>
          <Link as="button" {...navLinkStyle} onClick={logout}>
            <FiLogOut />
            Logout
          </Link>
        </Stack>
      </Box>
      <Box paddingEnd={{ base: 4, md: 8 }}>
        <Box maxWidth="2xl">
          {hasError ? (
            <Alert.Root status="error">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>An error occurred</Alert.Title>
                <Alert.Description>{error}</Alert.Description>
              </Alert.Content>
            </Alert.Root>
          ) : (
            children
          )}
        </Box>
      </Box>
      <Box
        as="footer"
        gridColumn="1 / -1"
        marginInline={{ base: 4, md: 8 }}
        paddingBlock={3}
        borderTopWidth="1px"
        borderColor="fg"
        textAlign="center"
        fontSize="xs"
        fontStyle="italic"
        color="fg.muted"
      >
        All the news that fits your feed.
      </Box>
    </Grid>
  );
};
