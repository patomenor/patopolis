import type { Meta, StoryObj } from '@storybook/react';

import { TechSection } from './TechGrid';

const meta = {
  title: 'Components/Tech/TechSection',
  component: TechSection,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    title: 'nossas tecnologias',
    text: 'Ferramentas que usamos no dia a dia. Clique em uma categoria para destacar.',
    categories: [
      { id: 'os', label: 'sis. op.' },
      { id: 'iac', label: 'iac' },
      { id: 'container', label: 'container' },
    ],
    techs: [
      { name: 'Debian', cat: 'os', iconKey: 'DiDebian' },
      { name: 'Ubuntu', cat: 'os', iconKey: 'FaUbuntu' },
      { name: 'Ansible', cat: 'iac', iconKey: 'SiAnsible' },
      { name: 'Terraform', cat: 'iac', iconKey: 'TbBrandTerraform' },
      { name: 'Docker', cat: 'container', iconKey: 'FaDocker' },
      { name: 'Kubernetes', cat: 'container', iconKey: 'SiKubernetes' },
    ],
  },
} satisfies Meta<typeof TechSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
