import './App.css'; 
 
const BillingDetails = ({ data }) => { 
  if (!data) return null; // Hide if no data 
 
  const total = data.quantity * data.unitPrice; 
 
  return ( 
    <div className="billing-details"> 
      <h3>Billing Summary</h3> 
      <div className="billing-card"> 
        <div className="detail-row"> 
          <span>Product</span> 
          <span>{data.productName}</span> 
        </div> 
        <div className="detail-row"> 
          <span>Quantity</span> 
          <span>{data.quantity}</span> 
        </div> 
        <div className="detail-row"> 
          <span>Unit Price</span> 
          <span>₱{data.unitPrice.toFixed(2)}</span> 
        </div> 
        <div className="total-row"> 
          <span>Total Amount</span>&nbsp;
          <span>₱{total.toFixed(2)}</span> 
        </div> 
      </div> 
    </div> 
  ); 
}; 
 
export default BillingDetails;