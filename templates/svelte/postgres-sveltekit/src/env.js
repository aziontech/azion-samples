import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
  NEONDB_SVELTEKIT_URL: {
    description: 'Neon (Postgres) connection string',
    static: true,
  },
})
