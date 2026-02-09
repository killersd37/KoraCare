const app = require('./src/app');
const { sequelize } = require('./src/models'); // Import sequelize instance

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        // Authenticate Database Connection
        // await sequelize.authenticate(); // Uncomment when DB is configured
        // console.log('Database connection established successfully.');

        // Sync models (optional, use migrations in production)
        // await sequelize.sync(); 

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        process.exit(1);
    }
}

startServer();
