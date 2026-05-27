import WalletBox from "./WalletBox";
import CouponBox from "./CouponBox";

import { FiArrowUpCircle } from "react-icons/fi";

function SummaryCard() {
  return (
    <div className="summary-card">
      <h2>Order Summary</h2>

      <div className="price-box">
        <div>
          <h1>
            ₹4,999
            <span className="month">/month</span>
          </h1>

          <p className="credit-text">Includes 5,000 credits/mo.</p>
        </div>

        <div className="selected-plan">
          <span>SELECTED PLAN</span>

          <h3>Startup</h3>
        </div>
      </div>

      <button className="upgrade-plan-btn">
        <FiArrowUpCircle />
        Upgrade to Growth Plan
      </button>

      <WalletBox />

      <CouponBox />

      <div className="price-details">
        <div className="row">
          <span>Subtotal</span>

          <span>₹14,999.00</span>
        </div>

        <div className="row">
          <span>Tax (18% GST)</span>

          <span>₹1,079.64</span>
        </div>

        <div className="row total-row">
          <span>Total due today</span>

          <span>16,078.64</span>
        </div>
      </div>

      <button className="payment-btn">Proceed to Payment</button>
    </div>
  );
}

export default SummaryCard;
