export const ENTITY_TYPES = {
  character: {
    label: 'Character',
    plural: 'Characters',
    color: 'bg-purple-500',
    textColor: 'text-purple-300',
    hex: '#a855f7',
    icon: 'IconUser',
  },
  environment: {
    label: 'Environment',
    plural: 'Environments',
    color: 'bg-emerald-500',
    textColor: 'text-emerald-300',
    hex: '#10b981',
    icon: 'IconTree',
  },
  prop: {
    label: 'Prop',
    plural: 'Props',
    color: 'bg-orange-500',
    textColor: 'text-orange-300',
    hex: '#f97316',
    icon: 'IconBox',
  },
  effect: {
    label: 'Effect',
    plural: 'Effects',
    color: 'bg-cyan-500',
    textColor: 'text-cyan-300',
    hex: '#06b6d4',
    icon: 'IconSparkles',
  },
};

export const ENTITY_TYPE_LIST = Object.keys(ENTITY_TYPES);
