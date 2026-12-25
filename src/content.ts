// Everything the page says about you lives here. Change it without touching the components.
export const email = 'akhilrajkkt@gmail.com'

export const links = {
  linkedin: 'https://www.linkedin.com/in/akhil-raj-2699371aa/',
  github: 'https://github.com/code-bounce',
  npm: 'https://www.npmjs.com/package/temenos',
  docs: 'https://temenosjs.github.io/temenos/',
  source: 'https://github.com/temenosjs/temenos',
  benchmarks: 'https://temenosjs.github.io/temenos/guides/benchmarks',
  loadTest: 'https://temenosjs.github.io/temenos/guides/load-testing',
}

export const facts = [
  { label: 'Now', value: 'Software Development Engineer 2 at Tekenlight Solutions' },
  { label: 'Made', value: 'Temenos JS, a backend framework for Bun' },
  { label: 'Based in', value: 'Bengaluru, India' },
]

export const jobs = [
  {
    title: 'Lending platform for Tally Solutions',
    role: 'Lead developer',
    text: 'I led the build from start to finish, and ran the project and the client discussions with Tally.',
    did: [
      'Designed the API and the database in Node.js, Express and MySQL',
      'Built the React web app where people apply for a loan',
      'Replaced submitting applications by hand with scheduled jobs',
      'Turned what Tally asked for into a technical plan',
    ],
    flow: {
      caption: 'How an application moves',
      steps: [
        { name: 'Apply', detail: 'React web app' },
        { name: 'Receive', detail: 'Express API' },
        { name: 'Store', detail: 'MySQL' },
        { name: 'Submit', detail: 'Scheduled job' },
      ],
    },
  },
  {
    title: 'Learning management system for iTranscend',
    role: 'Frontend lead',
    text: 'I designed the frontend from scratch for an LMS that people use on the web and on their phones.',
    did: [
      'Set up the reusable components and project structure the team adopted',
      'Led the web and mobile apps in React and React Native',
      'Agreed the API contracts with the backend team',
      'Reviewed code and mentored team members',
    ],
    flow: {
      caption: 'How a feature got built',
      steps: [
        { name: 'Agree', detail: 'API contract' },
        { name: 'Compose', detail: 'Reusable components' },
        { name: 'Review', detail: 'With the team' },
        { name: 'Ship', detail: 'Web and mobile' },
      ],
    },
  },
]

export const skills = [
  { label: 'Frontend', value: 'React, React Native, Next.js, Redux, Tailwind CSS' },
  { label: 'Backend', value: 'Node.js, Express, Bun, Elysia, REST APIs, Drizzle ORM, Better Auth' },
  { label: 'Data', value: 'PostgreSQL, MySQL, SQLite, Turso, Firebase' },
  { label: 'Languages', value: 'TypeScript, JavaScript, SQL, HTML, CSS' },
  { label: 'Education', value: 'Integrated M.Tech in Software Engineering, Vellore Institute of Technology, 2016 to 2021' },
]

export const plugins = [
  'anthropic',
  'api-keys',
  'azure-blob',
  'better-auth',
  'brevo',
  'broker-postgres',
  'bullmq',
  'cashfree',
  'cloudflare-kv',
  'devtools',
  'drizzle',
  'dynamodb',
  'fcm',
  'gateway',
  'gcs',
  'jobs-dashboard',
  'jwt',
  'kysely',
  'launchdarkly',
  'mailgun',
  'meilisearch',
  'memcached',
  'mikro-orm',
  'mollie',
  'mongodb',
  'mongoose',
  'msg91',
  'nats',
  'oauth',
  'openai',
  'opentelemetry',
  'paddle',
  'paypal',
  'paystack',
  'pg-boss',
  'posthog',
  'postmark',
  'prisma',
  'rabbitmq',
  'razorpay',
  'react-email',
  'redis',
  'resend',
  's3',
  'sendgrid',
  'sentry',
  'sequelize',
  'server-timing',
  'ses',
  'smtp',
  'sqs',
  'stripe',
  'twilio',
  'typeorm',
  'typesense',
  'web-push',
  'webhooks',
]
