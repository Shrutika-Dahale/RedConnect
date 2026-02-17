import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import "./DonorInfo.css";

function DonorInfo() {
  const [donors, setDonors] = useState([]);
  const [filteredDonors, setFilteredDonors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCity, setSelectedCity] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("");
  const [selectedAvailability, setSelectedAvailability] = useState("");

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        setLoading(true);
      const querySnapshot = await getDocs(collection(db, "donors"));
      const donorList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setDonors(donorList);
      setFilteredDonors(donorList);
    } catch (error) {
        console.error("Error fetching donors:", error); 
      } finally {
        setLoading(false); 
      }
    };

    fetchDonors();
  }, []);

  // 🔥 Updated Filter Logic (3 filters now)
  useEffect(() => {
    let result = donors;

    if (selectedCity) {
      result = result.filter(donor => donor.city === selectedCity);
    }

    if (selectedGroup) {
      result = result.filter(donor => donor.bloodGroup === selectedGroup);
    }

    if (selectedAvailability) {
      result = result.filter(
        donor => donor.availability === selectedAvailability
      );
    }

    setFilteredDonors(result);
  }, [selectedCity, selectedGroup, selectedAvailability, donors]);

  return (
    <div className="donor-container">

      {/* 🔝 Filter Section */}
      <div className="filter-block">
        <select onChange={(e) => setSelectedCity(e.target.value)}>
          <option value="">Select City</option>
          <option value="shrirampur">shrirampur</option>
          <option value="rahata">rahata</option>
          <option value="shirdi">shirdi</option>
        </select>

        <select onChange={(e) => setSelectedGroup(e.target.value)}>
          <option value="">Select Blood Group</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="O+">O+</option>
          <option value="AB+">AB+</option>
        </select>

        {/*Availability Filter */}
        <select onChange={(e) => setSelectedAvailability(e.target.value)}>
          <option value="">Select Availability</option>
          <option value="Available">Available</option>
          <option value="Not Available">Not Available</option>
        </select>
      </div>
      {loading ? (
        <p className="loading-msg">Loading donors...</p>
      ) : (
        <>

      
      <div className="donor-header">
        <div>S.No</div>
        <div>Name</div>
        <div>Phone</div>
        <div>City</div>
        <div>Blood Group</div>
        <div>Availability</div>
      </div>

      {/* Rows */}
      <div className="donor-list">
        {filteredDonors.length === 0 ? (
          <h3>No donors found</h3>
        ) : (
          filteredDonors.map((donor, index) => (
            <div key={donor.id} className="donor-row">
              <div>{index + 1}</div>
              <div>{donor.name}</div>
              <div>{donor.phone}</div>
              <div>{donor.city}</div>
              <div>{donor.bloodGroup}</div>
              <div>{donor.availability}</div>
            </div>
          ))
        )}
        </div>
       </>
      )}

    </div>
  );
}

export default DonorInfo;