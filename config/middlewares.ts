import type { Core } from '@strapi/strapi';

const config: Core.Config.Middlewares = [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
    {
    name: 'strapi::cors',
    config: {
      origin: [
        'https://restaurant-frontend-i2j8.vercel.app',
        'https://restaurant-frontend-hazel.vercel.app',
        'http://localhost:5173',
        'http://localhost:3000'
      ],
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD'],
      headers: '*',
    },
  },
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

export default config;
