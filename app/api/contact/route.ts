export async function POST(req:Request){const data=await req.json();console.log('EP contact:',data);return Response.json({ok:true});}
