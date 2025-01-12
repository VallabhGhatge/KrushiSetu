import React, { useEffect, useState } from "react";

const ListBuyers = () => {
  const [buyers, setBuyers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBuyers = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/users/buyer");
        if (!response.ok) {
          throw new Error("Failed to fetch buyers");
        }
        const data = await response.json();
        setBuyers(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBuyers();
  }, []);

  if (loading) {
    return <div>Loading buyers...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Buyers List</h1>
      {buyers.length > 0 ? (
        <ul>
          {buyers.map((buyer) => (
            <li key={buyer._id}>
              <strong>
                {buyer.firstName} {buyer.lastName}
              </strong>
              <p>Email: {buyer.email}</p>
              <p>Phone: {buyer.phoneNumber}</p>
              <p>
                Location: {buyer.state}, {buyer.country}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No buyers found.</p>
      )}
    </div>
  );
};

export default ListBuyers;
