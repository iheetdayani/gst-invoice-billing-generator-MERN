import Invoice from "../Models/Invoice.js";
const createinvoice=async(req,res)=>{
  try{
    const data=await Invoice.create(req.body);
    res.status(201).json({
      data:data,
      message:"Invoice created SuccessFully"
    })
  }catch(error){
    res.status(400).json({
       error:error.message,
      message:"Error while create Invoice"
    })
  }
}
const GetAllinvoice=async(req,res)=>{
  try{
    const data=await Invoice.find();
    res.status(200).json({
      data:data,
      message:"Invoice Fetched SuccessFully"
    })
  }catch(error){
    res.status(400).json({
      error:error.message,
      message:"Error while Fetch Invoice"
    })
  }
}
const GetAllinvoiceById=async(req,res)=>{
  try{
    const data=await Invoice.findById(req.params.id);
    if (!data) {
    return res.status(404).json({
        message: "Invoice not found"
    });
}

res.status(200).json({
    data: data,
    message: "Invoice fetched successfully"
});
  }catch(error){
    res.status(400).json({
      error:error.message,
      message:"Error while Fetch Invoice By their Id"
    })
  }
}
 const Deleteinvoice = async (req, res) => {
    try {
        const data = await Invoice.findByIdAndDelete(req.params.id);

        if (!data) {
            return res.status(404).json({
                message: "Invoice not found"
            });
        }

        res.status(200).json({
            data,
            message: "Invoice deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
};
export {GetAllinvoice,createinvoice,GetAllinvoiceById,Deleteinvoice}