import { FiTag, FiChevronUp } from "react-icons/fi";

function CouponBox() {
  return (
    <div className="coupon-box">
      <div className="coupon-header">
        <div className="coupon-title">
          <FiTag />

          <h5>Apply Coupon</h5>
        </div>

        <FiChevronUp />
      </div>

      <div className="coupon-input">
        <input placeholder="Enter coupon code" />

        <button className="apply-btn">Apply</button>
      </div>

      <div className="coupon-option active">
        <div>
          <strong>WELCOME20</strong>

          <span className="offer-text">20% off on your first</span>
        </div>

        <div className="radio active"></div>
      </div>

      <div className="coupon-option">
        <div>
          <strong>ANNUAL50</strong>

          <span className="offer-text">50% off on annual plans</span>
        </div>

        <div className="radio"></div>
      </div>
    </div>
  );
}

export default CouponBox;
