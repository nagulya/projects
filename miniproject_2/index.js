const express = require("express");
const { PrismaClient } = require("@prisma/client");

const  app = express();
const prisma = new PrismaClient();
app.use(express.json());

 

app.get("/" , (req , res) => {

    res.send("nagul krithika is working");
}); 
app.get("/restaurants", async (req , res) => {
    try {
       const restaurantData = await prisma.restaurants.findMany()
        res.send(restaurantData);
    } catch (error){
        console.log("cant fetchings:", error);
        res.status(500).json({
            message: "Error Fetching data", 
            error: error.message,
         });
    }
});
app.get("/restaurant/:id", async (req, res)=>{
    try{
    const restaurant_id = req.params.id;
    const restaurantData = await prisma.restaurants.findUnique({    
        where: {
        restaurant_id : restaurant_id,
    },
});
if (!restaurantData) {
   return  res.status(404).json({ message: "Data not found", 
        });
    }
    res.status(200).json({ message : " nagul krithika", 
         data : restaurantData,
    });
  } catch (error){
    console.log("Error fetching restaurant:", error);
    res.status(500).json({ message: "Internal Server Error",  
      error: error.message,
    });
  }
}); 
app.post("/restaurants" , async (req , res) => {
    try{

        const data = req.body;

        const newRestaurantData = await prisma.restaurants.create({
            data:{
                name: data.name,
              location: data.location,
              image_url: data.image_url,
                offer: data.offer,
            },
        });

           res.status(201).json({
            message: "Restaurant are created",
            data: newRestaurantData,
           });
     
    } catch (error){
        
        console.log("Error fetching restaurant:", error);
    res.status(500).json({ message: "Internal Server Error",  
      error: error.message,
    
    });
      }
   });

app.put("/restaurants", async (req, res) => {
        try {
          const data = req.body;

           if (!data. restaurant_id) {
      return res.status(400).json({
        message: "hotel_id is required",
      });
    }
          const  newUpdatedData = await prisma.restaurants.update({
            where: {
               restaurant_id: data. restaurant_id,
            },
            data: {
              name : data.name,
              location : data.location,
              image_url : data.image_url,
              offer : data.offer,
            },
          });
          res.status(200).json({ message: "Restaurant updated successfully",
            data: newUpdatedData,
            });
            } catch (error) {      
              console.log("Error fetching restaurant:", error);
            res.status(500).json({ message: "Internal Server Error",
      error: error.message,
        });
      }
    });

    app.delete("/restaurant", async (req , res) => {
        try{

            const data = req.body;

          await prisma.restaurants.delete({
            where: {
                restaurant_id: data.restaurant_id,
            },
            });

            res.status(200).json({ message: "Restaurant delete successfully" });

        } catch (error) {
            console.log("Internal server error", error);
            res.status(500).json({message: "Internal server error", error: error
           });
        }
    });

      const PORT =7000;  
   app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});