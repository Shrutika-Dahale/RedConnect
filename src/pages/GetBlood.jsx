import { useState,useEffect } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import "./GetBlood.css";

function GetBlood() {

  const [inputs, setInputs] = useState({
    city: "",
    bloodGroup: ""
  });

  const [donors, setDonors] = useState([]);
  const [searched, setSearched] = useState(false);
  const [selectedDonor, setSelectedDonor] = useState(null);
  const [loading, setLoading] = useState(false);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({...prev,[name]: value}));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!inputs.city || !inputs.bloodGroup) {
    alert("Please enter city and blood group");
    return;
  }

  try {
    setLoading(true);
    const donorRef = collection(db, "donors");

    const q = query(
      donorRef,
      where("bloodGroup", "==", inputs.bloodGroup),
      where("city", "==", inputs.city.trim().toLowerCase())
    );

    const querySnapshot = await getDocs(q);

    const donorList = [];

    querySnapshot.forEach((doc) => {
      donorList.push({ id: doc.id, ...doc.data() });
    });

    setDonors(donorList);
    setSearched(true);

  } catch (error) {
    console.error("Error fetching donors:", error);
  }
  finally {
      setLoading(false);
    }
};
const handleGetBlood = (donor) => {
    setSelectedDonor(donor);
  };

  return (
    <div className="getblood-container">
      {/*  Show confirmation page if donor selected */}
      {selectedDonor ? (
        <div className="confirmation-container">
          <h2> Donor will reach out soon!</h2>

          <div className="confirmation-card">
            <p><strong>Name:</strong> {selectedDonor.name}</p>
            <p><strong>Phone:</strong> {selectedDonor.phone}</p>
            <p><strong>Blood Group:</strong> {selectedDonor.bloodGroup}</p>
            <p><strong>City:</strong> {selectedDonor.city}</p>
            {isMobile ? (
              <a
                href={`tel:${selectedDonor.phone}`}
                className="call-btn"
              >
                📞 Call Now
              </a>
            ) : (
              <button
                className="copy-btn"
                onClick={() => {
                  navigator.clipboard.writeText(selectedDonor.phone);
                  alert("Number copied to clipboard!");
                }}
              >
                📋 Copy Number
              </button>
            )}
          </div>

          <button
            onClick={() => setSelectedDonor(null)}
          >
            Back to Search
          </button>
        </div>

      ) : (

        <>
      <form onSubmit={handleSubmit} className="getblood-form">

        <label>Enter Blood Group
          <select name="bloodGroup" value={inputs.bloodGroup} onChange={handleChange}
          >
            <option value="">Select</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </label>

        <br /><br />

        <label>
          City:
          <input type="text" name="city" value={inputs.city} onChange={handleChange}/>
        </label>

        <br /><br />

        <button type="submit" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>


      </form>
       {searched && (
            <div className="results-container">
              {donors.length > 0 && (
                <div className="donor-header">
                  <div>#</div>
                  <div>Name</div>
                  <div>Phone</div>
                  <div>City</div>
                  <div>Blood Group</div>
                  <div>Action</div>
                </div>
              )}
              {donors.length === 0 ? (
                <p className="no-results">No donors found in {inputs.city} for {inputs.bloodGroup} </p> 
              ) : (

                donors.map((donor, index) => (
                  <div key={donor.id} className="donor-card">
                    <div>{index + 1}</div>
                    <div>{donor.name}</div>
                    <div>{donor.phone}</div>
                    <div>{donor.city}</div>
                    <div>{donor.bloodGroup}</div>

                    <div>
                      <button className="getblood-btn"onClick={() => handleGetBlood(donor)}>Get Blood</button>
                    </div>
                  </div>
                ))
              )}
              </div>
          )}
        </>
      )}
      </div>
  );
}

export default GetBlood;