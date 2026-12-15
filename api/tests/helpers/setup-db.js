import { afterAll, afterEach, beforeAll } from "vitest";

import Mongoose from "mongoose";

import {MongoMemoryServer} from "mongodb-memory-server";
import mongoose from "mongoose";

let mongoServer

beforeAll(async ()=> {
    mongoServer = await MongoMemoryServer.create()
    await mongoose.connect(mongoServer.getUri())
})

afterEach(async ()=> {
    const collections = await mongoose.
    connection.db.collections()

    for(const collection of collections) {
        await collection.deleteMany({})
    }
})

afterAll(async () =>{
    await mongoose.disconnect()
    await mongoServer.stop()
})