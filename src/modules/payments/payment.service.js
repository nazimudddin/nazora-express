import { getPaymentsCollection } from "./payment.model.js";

const LoadAllPayments = async(req,res)=>{
const cursor =  getPaymentsCollection().find({});
const payments = await cursor.toArray();
return payments;

};
export default{
    LoadAllPayments
}