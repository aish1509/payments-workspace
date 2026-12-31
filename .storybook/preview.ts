import type { Preview } from '@storybook/react-vite';
import '../src/styles/global.css';

const preview: Preview = {
  parameters: {
    // Show accessibility problems as errors in the Storybook panel.
    a11y: { test: 'error' },
  },
};

export default preview;
