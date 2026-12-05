import type { Preview } from "storybook-react-rsbuild";

import { Box, Center, Container, MantineProvider } from "@mantine/core";

import { Paper, resolveCssVariables, theme } from "../src";

import "@mantine/core/styles.layer.css";
import "@mantine/dates/styles.layer.css";
import "@mantine/notifications/styles.layer.css";

import "../src/styles.css";

type Parameters = {
  preview?: {
    layout?: boolean;
  };
};

export default {
  decorators: [
    (Story, context) => {
      const parameters = context.parameters as Parameters;
      const layout = parameters.preview?.layout ?? true;

      return (
        <MantineProvider
          cssVariablesResolver={resolveCssVariables}
          forceColorScheme="light"
          theme={theme}
        >
          <Box h="100%" id="preview" w="100%">
            {layout ? (
              <Box h="100%" px="xl" py="xl" w="100%">
                <Container h="100%" w="100%">
                  <Paper h="100%" p="xl" w="100%">
                    <Center h="100%">
                      <Story />
                    </Center>
                  </Paper>
                </Container>
              </Box>
            ) : (
              <Story />
            )}
          </Box>
        </MantineProvider>
      );
    },
  ],
  parameters: {
    controls: {
      disableSaveFromUI: true,
      expanded: true,
    },
    layout: "fullscreen",
  },
} satisfies Preview;
