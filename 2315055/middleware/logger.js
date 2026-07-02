const axios=require("axios");
const getAccessToken=require("./auth");

async function Log(stack,level,packageName,message){
    try{
        const accessToken=await getAccessToken();
        const response=await axios.post("http://4.224.186.213/evaluation-service/logs",{
            stack:stack,
            level:level,
            package:packageName,
            message:message
        },{
            headers:{
                Authorization:`Bearer ${accessToken}`
            }
        });
        console.log("Log sent successfully");   
        console.log(response.data);
    }
    catch(error){
        console.log("Failed to send log");
        console.log(error.response?.data || error.message);
    }
}
module.exports=Log;