import React, { useEffect, useState } from "react";

const ListSellers = () => {
  const [sellers, setSellers] = useState([]); // State to store the list of sellers
  const [loading, setLoading] = useState(true); // State to handle loading state
  const [error, setError] = useState(null); // State to handle errors

  // Fetch sellers from the backend
  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/users/seller");
        if (!response.ok) {
          throw new Error("Failed to fetch sellers");
        }
        const data = await response.json();
        setSellers(data); // Update the sellers state with the fetched data
      } catch (error) {
        setError(error.message); // Set error message if something goes wrong
      } finally {
        setLoading(false); // Set loading to false after the request completes
      }
    };

    fetchSellers();
  }, []);

  // Display loading state
  if (loading) {
    return <div>Loading sellers...</div>;
  }

  // Display error message if there's an error
  if (error) {
    return <div>Error: {error}</div>;
  }

  // Display the list of sellers
  return (
    <div>
      <h1>Sellers List</h1>
      {sellers.length > 0 ? (
        <ul>
          {sellers.map((seller) => (
            <li key={seller._id}>
              <strong>
                {seller.firstName} {seller.lastName}
              </strong>
              <p>Email: {seller.email}</p>
              <p>Phone: {seller.phoneNumber}</p>
              <p>
                Location: {seller.state}, {seller.country}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No sellers found.</p>
      )}
    </div>
  );
};

export default ListSellers;
