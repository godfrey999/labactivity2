import { useState } from 'react'; 
import ProductDetails from './ProductDetails'; 
import BillingDetails from './BillingDetails'; 
import './App.css'; 
 
function App() { 
  const [billingData, setBillingData] = useState(null); 
 
  const handleCalculate = (data) => { 
    setBillingData(data); // Update state with product data 
  }; 
 
  const handleReset = () => { 
    setBillingData(null); // Clear billing data to hide the component 
  }; 
 
  return ( 
    <div className="app-container"> 
      <h1>Price Checker</h1> 
      <p className="subtitle">Enter product details to calculate the total price</p> 
      <div className="content-wrapper"> 
        <ProductDetails onCalculate={handleCalculate} onReset={handleReset} /> 
        <BillingDetails data={billingData} /> 
      </div> 
    </div> 
  ); 
} 
 
export default App;