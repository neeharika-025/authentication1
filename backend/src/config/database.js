const mongoose=require("mongoose")
const connectDB=async()=>{
    await mongoose.connect("mongodb+srv://rontalaneeharika:TUqF1SO7sQRIPdMg@nxtwavedemo.i93khnb.mongodb.net/?appName=NxtwaveDemo")
}
module.exports=connectDB