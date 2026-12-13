import product from "../Models/product.js";
const createProduct=async(req,res)=>{
  try{
    const data=await product.create(req.body);
    res.status(201).json({
      data:data,
      message:"product created SuccessFully"
    })
  }catch(error){
    res.status(400).json({
       error:error.message,
      message:"Error while create product"
    })
  }
}
const GetAllproducts=async(req,res)=>{
  try{
    const data=await product.find();
    res.status(200).json({
      data:data,
      message:"product Fetched SuccessFully"
    })
  }catch(error){
    res.status(400).json({
      error:error.message,
      message:"Error while Fetch product"
    })
  }
}
const GetAllproductsById=async(req,res)=>{
  try{
    const data=await product.findById(req.params.id);
    if (!data) {
    return res.status(404).json({
        message: "Product not found"
    });
}

res.status(200).json({
    data: data,
    message: "Product fetched successfully"
});
  }catch(error){
    res.status(400).json({
      error:error.message,
      message:"Error while Fetch product By their Id"
    })
  }
}
 const Deleteproduct = async (req, res) => {
    try {
        const data = await product.findByIdAndDelete(req.params.id);

        if (!data) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            data,
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
};
const Updateproduct=async(req,res)=>{
   try {
        const data = await product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!data) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            data,
            message: "Product updated successfully"
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
};
export {GetAllproducts,createProduct,GetAllproductsById,Deleteproduct,Updateproduct}