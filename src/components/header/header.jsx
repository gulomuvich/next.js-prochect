import {
  Container,
  Group,
  Text,
  Button,
  Anchor,
} from "@mantine/core";

export default function header() {
  return (
    <div>
    <Container size="xl">
      <Group justify="space-between" h={70}>

        {/* Logo */}
        <Text fw={800} fz={32}>
          Order<span style={{ color: "orange" }}>uk</span>
        </Text>

        {/* Menu */}
        <Group gap="xl">
          <Button
            color="orange"
            radius="xl"
            size="sm"
          >
            Home
          </Button>

          <Anchor c="black" size="sm">
            Browse Menu
          </Anchor>

          <Anchor c="black" size="sm">
            Special Offers
          </Anchor>

          <Anchor c="black" size="sm">
            Restaurants
          </Anchor>

          <Anchor c="black" size="sm">
            Track Order
          </Anchor>
        </Group>

        {/* Login */}
        <Button
          color="dark"
          radius="xl"
          size="sm"
        >
          🟠 Login/Signup
        </Button>

      </Group>
    </Container>
    </div>
  )
}
