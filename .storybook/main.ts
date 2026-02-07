import postcss from 'postcss';
// import * as tailwindcss from '../tailwind.config';

import type { StorybookConfig } from "@storybook/react-webpack5";

const config: StorybookConfig = {
  stories: [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    "@storybook/addon-webpack5-compiler-swc",
    "@storybook/addon-onboarding",
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
    "@storybook/addon-styling-webpack",
    {
      name: '@storybook/addon-postcss',
      options: {
        postcssLoaderOptions: {
          implementation: postcss,
          postcssOptions: {
            plugins: {
              tailwindcss: {
                content: ["./src/components/**/*.{ts,tsx}"],
                theme: {
                  extend: {},
                },
                plugins: [],
                safelist: [
                  {
                    pattern: /bg-+/,
                  },
                  {
                    pattern: /text-+/,
                  },
                ],
              },
              autoprefixer: {
                // autoprefixer options
              },
            },
          },
        },
      },
    }
  ],
  framework: {
    name: "@storybook/react-webpack5",
    options: {},
  },
};

export default config;
