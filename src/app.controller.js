import { userRouter } from "./Modules/index.js"
import { connectDb } from "./DB/connection.js"


export const bootstrap = async (app,express)=>{
    app.use(express.json())
    await connectDb()
    app.get("./", (req,res) => {
        res.json("Get Request to the Homepage")
    })

    app.use("./dummy", (req,res) => {
        return res.status(404).json({message:"Page is not Found"})
    })
}