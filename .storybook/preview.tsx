import type { Preview } from '@storybook/react-vite';
import { ThemeRuntime } from '../src/ThemeRuntime';
import '../src/global.css';
const preview: Preview = {
  decorators: [(Story, context) => (
    <ThemeRuntime
      showStatus={context.parameters.readyOnShowThemeStatus !== false}
      scheme={context.parameters.readyOnScheme === 'dark' ? 'dark' : undefined}
    >
      <Story />
    </ThemeRuntime>
  )],
  parameters: { layout: 'padded' },
};
export default preview;
