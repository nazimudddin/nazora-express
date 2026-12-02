import paymentService from "./payment.service.js";

const getAllPayments = async(req,res)=>{
const payments = await paymentService.LoadAllPayments();
res.send(
  {
    data: payments,
  }
)
}
export default{
    getAllPayments
}