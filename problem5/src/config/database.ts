import mongoose from 'mongoose';

// TODO: Should use environment variables in production
const MONGODB_URI = 'mongodb://localhost:27017/todo-app';

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
  } catch (e) {
    console.error('Error connecting to MongoDB:', e);
    process.exit(1);
  }
};

process.on('SIGINT', async () => {
  try {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
    process.exit(0);
  } catch (e) {
    console.error('Error closing MongoDB connection:', e);
    process.exit(1);
  }
});
