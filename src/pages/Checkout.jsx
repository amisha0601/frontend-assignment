import Header from "../components/Header";
import DetailsForm from "../components/DetailsForm";
import SummaryCard from "../components/SummaryCard";

function Checkout() {
  return (
    <div className="checkout-page">
      <Header />

      <div className="content-section">
        <DetailsForm />

        <SummaryCard />
      </div>
    </div>
  );
}

export default Checkout;
