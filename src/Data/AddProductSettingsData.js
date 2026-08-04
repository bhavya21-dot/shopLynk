import { app_icons } from '../Config/Icons';

export const SETTINGS_DUMMY_DATA = [
  {
    id: 'out_of_stock',
    label: 'Out of stock',
    value: true,
    icon: 'cube-outline',
    hasConditionalField: false,
  },
  {
    id: 'can_cancel',
    label: 'User can cancel the order?',
    value: false,
    icon: 'help-circle-outline',
    hasConditionalField: false,
  },
  {
    id: 'can_return',
    label: 'User can return the order?',
    value: true,
    icon: app_icons.RETURN,
    hasConditionalField: true,
    conditionalLabel: '10 days from delivery',
  },
];
