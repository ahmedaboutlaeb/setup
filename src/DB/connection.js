import {MongoClient}  from "mongodb"
const dbName = "Sara7a" // add your database name 
const dbURI = `mongodb://127.0.0.1:27017/${dbName}`

const client = new MongoClient(dbURI)
export const db = client.db(dbName)
export const connectDb = async () => {
    try{
        await client.connect()
        console.log("MongoDB Server is connected Successfully");
    }catch(error){
        console.log({message:"DB Connection Failed"}, {error:error.message});
    }
}