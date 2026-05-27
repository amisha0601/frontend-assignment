import InputField from "./InputField";

function DetailsForm() {
  return (
    <div className="details-card">
      <div className="back-link">← Back to plans</div>

      <h2>Review your details</h2>

      <h4>Billing Information</h4>

      <div className="form-grid">
        <InputField label="Company Name" placeholder="abhigyan" />

        <InputField label="Email" placeholder="abhigyan.pandey@getreelax.com" />

        <InputField label="GST Number (Optional)" placeholder="GST Number" />

        <InputField label="PAN Number (Optional)" placeholder="PAN Number" />

        <InputField label="Premise/House no." placeholder="Premise/House no." />

        <InputField label="Street" placeholder="Street" />

        <InputField label="State" placeholder="Select state" isSelect={true} />

        <InputField label="City" placeholder="Select city" isSelect={true} />

        <InputField label="Country" placeholder="India" />

        <InputField label="Pin Code" placeholder="Pincode" />
      </div>

      <div className="button-area">
        <button className="cancel-btn">Cancel</button>

        <button className="save-btn">Save Details</button>
      </div>
    </div>
  );
}

export default DetailsForm;
