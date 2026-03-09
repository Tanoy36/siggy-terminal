export default async function handler(req,res){

if(req.method!=="POST"){
return res.status(405).json({error:"method not allowed"})
}

const response=await fetch(
"https://openrouter.ai/api/v1/chat/completions",
{
method:"POST",
headers:{
"Content-Type":"application/json",
"Authorization":`Bearer ${process.env.OPENROUTER_KEY}`
},
body:JSON.stringify(req.body)
}
)

const data=await response.json()

res.status(200).json(data)

}
