import React, { useEffect, useState } from "react";

const PurchasedPlans = ({ userData }) => {
  const userId = userData?._id;
  const [plansData, setPlansData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) {
      const fetchPurchasedPlans = async () => {
        try {
          const response = await fetch(
            `http://localhost:5000/api/user/${userId}/purchased-plans-details`
          );
          if (!response.ok) {
            throw new Error("Failed to fetch purchased plans details");
          }
          const data = await response.json();
          setPlansData(data);
          setLoading(false);
        } catch (err) {
          console.error(err);
          setError(err.message);
          setLoading(false);
        }
      };

      fetchPurchasedPlans();
    }
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Purchased Plans</h1>
      <p>
        <strong>Total Number Of Contacts:</strong> {plansData.userContacts}
      </p>
      {plansData.purchasedPlans.length === 0 ? (
        <p>No plans purchased yet.</p>
      ) : (
        <ul>
          {plansData.purchasedPlans.map((plan) => (
            <li key={plan.planId}>
              <h3>{plan.name}</h3>
              <p>
                <strong>Discounted Price:</strong> ${plan.discountedPrice}
              </p>
              <p>
                <strong>Contacts:</strong> {plan.contacts}
              </p>
              <p>
                <strong>Purchase Date:</strong>{" "}
                {new Date(plan.purchaseDate).toLocaleString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  hour: "numeric",
                  minute: "numeric",
                  hour12: true,
                })}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PurchasedPlans;
