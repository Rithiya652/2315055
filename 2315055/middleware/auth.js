const axios=require("axios");
let accessToken=null;
async function getAccessToken(){
    try{
        if(accessToken){
            return accessToken;
        }
        const response=await axios.post("http://4.224.186.213/evaluation-service/auth",{
            email:"2315055@nec.edu.in",
            name:"Rithiya M",
            rollNo:"2315055",
            accessCode:"ERzUyx",
            clientID:"c26cae49-1a7f-48c5-ad0c-07b6ad3065de",
            clientSecret: "gYybTZYrpHErwCDp"
        }
        );
        accessToken=response.data.access_token;
        return accessToken;

    }
    catch(error){
        console.log("Authentication Failed");
        console.log(error.response?.data || error.message);
    }
}
module.exports=getAccessToken;