import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { ApolloGateway, IntrospectAndCompose } from '@apollo/gateway';

async function startGateway() {
    const gateway = new ApolloGateway({
        supergraphSdl: new IntrospectAndCompose({
            subgraphs: [
                { name: 'pasien', url: process.env.PASIEN_SERVICE_URL || 'http://localhost:3001/graphql' },
                { name: 'doctor', url: process.env.DOCTOR_SERVICE_URL || 'http://localhost:3002/graphql' },
                { name: 'visit', url: process.env.VISIT_SERVICE_URL || 'http://localhost:3003/graphql' },
                { name: 'auth', url: process.env.AUTH_SERVICE_URL || 'http://localhost:4003/graphql' },
            ],
        }),
    });

    const server = new ApolloServer({
        gateway,
    });

    const port = parseInt(process.env.PORT || '4000');

    const { url } = await startStandaloneServer(server, {
        listen: { port },
    });

    console.log(`🚀 HIS Gateway ready at ${url}`);
    console.log(`📊 GraphQL Playground available at ${url}`);
}

startGateway().catch((err) => {
    console.error('Failed to start gateway:', err);
    process.exit(1);
});
