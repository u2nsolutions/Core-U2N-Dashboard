const headers = {
  $id: 'request-headers',
  type: 'object',
  required: ['x-channel-id'],
  properties: {
    Authorization: { type: 'string' },
    'x-channel-id': {
      type: 'string',
      default: 'WEB',
      enum: ['WEB', 'IOS', 'ANDROID'],
      description: "Example values: 'WEB'",
    },
  },
} as const;

export const commonRequestSchemas = [headers];
