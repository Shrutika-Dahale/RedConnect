import { useState,useEffect } from "react";
import "./DonorForm.css";
import { db,auth } from "../firebase";
import { collection, addDoc,query,where,getDocs } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function DonorForm() {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    name: "",
    bloodGroup: "",
    city: "",
    phone: "",
    availability: ""
  });
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState("");         
  const [success, setSuccess] = useState("");     


   useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate("/login");
      }
    });

    return () => unsubscribe();
  }, [navigate]);


  function handleChange(e) {
    const { name, value } = e.target;

    setInputs((prevState) => ({
      ...prevState,
      [name]: value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");   
    setSuccess("");


    const name = inputs.name.trim();
    const city = inputs.city.trim().toLowerCase();
    const phone = inputs.phone.trim();
    const bloodGroup = inputs.bloodGroup;
    const availability = inputs.availability;

    
    if (!name || !bloodGroup || !city || !phone || !availability) {
     setError("Please fill all fields.");
      return; 
    }

    if (phone.length !== 10 || isNaN(phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    try {
      setLoading(true);
      const donorQuery = query(
        collection(db, "donors"),
        where("userId", "==", auth.currentUser.uid)
      );

      const querySnapshot = await getDocs(donorQuery);

      if (!querySnapshot.empty) {
        setError("You are already registered as a donor!");
        navigate("/");
        return; 
      }

      await addDoc(collection(db, "donors"), {
        name,
        bloodGroup,
        city,
        phone,
        availability,
        userId: auth.currentUser.uid,
        email: auth.currentUser.email,
        createdAt: new Date()
      });

      setSuccess("Congratulations! Registered Successfully");
      setTimeout(() => navigate("/"), 1500);

    } catch (error) {
      console.error("Error adding donor: ", error);
      setError("Something went wrong!");
    }
    finally {
      setLoading(false); // re-enable button always
    }
  }

  return (
    <div className="form-container">
        
        <form onSubmit={handleSubmit}>
            <br /><br />
            <br /><br />

           <label>Blood Group:
                <select name="bloodGroup" value={inputs.bloodGroup} onChange={handleChange}>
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
            <br></br>
            <label>Enter your Name:
                <input type="text" name="name" value={inputs.name} onChange={handleChange}/>
            </label>

            <br /><br />
            

            <label>City:
            <input type="text" name="city" value={inputs.city} onChange={handleChange}/>
            </label>

            <br /><br />

            <label>Phone:
            <input type="tel" name="phone" value={inputs.phone} onChange={handleChange}/>
            </label>

            <br /><br />

            <label>Availability:
            <select name="availability" value={inputs.availability} onChange={handleChange}>
            <option value="">Select</option>
            <option value="Available">Available</option>
            <option value="Not Available">Not Available</option>
                </select>
            </label>

            <br /><br />

           {error && <p className="error-message">{error}</p>}
           {success && <p className="success-message">{success}</p>}

            {/*disabled while loading */}
            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit"}
            </button>
    </form>
    
    </div>
  );
}

export default DonorForm;