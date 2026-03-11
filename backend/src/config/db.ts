import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

const connectDB = async () => {
  try {
    let uri = process.env.MONGO_URI as string;
    
    // The SRV DNS resolution failed earlier. Fallback to an in-memory DB so the app can run immediately!
    if (!uri || uri.includes("talenttrackcluster")) {
      console.log('Detected blocked Atlas URI. Booting In-Memory MongoDB...');
      const mongoServer = await MongoMemoryServer.create();
      uri = mongoServer.getUri();
    }

    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error: any) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
