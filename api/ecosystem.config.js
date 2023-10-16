const dotenv = module.require('dotenv')
dotenv.config({ path: '.env.local' })
const name = process.env['PM2_APP_NAME'] || 'cf-api-' + (process.env.NODE_ENV || 'stage')
const cwd = process.env['PWD'] || __dirname
const port = process.env['PM2_APP_PORT'] || 8080
module.exports = {
  apps: [
    {
      name: name,
      exec_mode: 'cluster',
      instances: 1,
      cwd: cwd,
      script: './build/main.js',
      out_file: "./logs/api.log",
      error_file: "./logs/api-error.log",
    },
  ],
}
