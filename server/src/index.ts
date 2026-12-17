import {app} from './app.js'; import {env} from './config/env.js'; import {prisma} from './database/prisma.js';
const server=app.listen(env.PORT,'0.0.0.0',()=>console.log(`ClientMind API listening on ${env.PORT}`));
async function shutdown(){server.close();await prisma.$disconnect();process.exit(0);}
process.on('SIGTERM',shutdown);process.on('SIGINT',shutdown);
