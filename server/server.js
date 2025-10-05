import express from "express"

const app = express();

const port = process.env.PORT || 5000;

app.get ("/posts", async (req ,res )=>{
    
    try {
        const response= await fetch("https://jsonplaceholder.typicode.com/posts?_limit=50");
        const data = await response.json();
        res.json(data);
        
    } catch (error) {
        console.error("Error fetching posts:", error);
        res.status(500).json({error: "Error fetching posts"})
        
    }
});

app.get("/post/:id", async (req,res)=> {
    const {id} = req.params;
    try {
       const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
     
       const data = await response.json();
            res.json(data);
        
    } catch (error) {
                console.error("Error fetching posts:", error);
        res.status(500).json({error: "Error fetching posts"})
        
    }
})

app.get("/", (_req, res) => res.send("API is up. Try /posts or /post/1"));


app.listen(port ,()=>
{
    console.log(`port is running:${port}`)
})