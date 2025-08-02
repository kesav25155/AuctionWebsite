import React, { useState, useEffect } from 'react';
import './QuizAuction.css'; // Import CSS file for styling

const App = () => {
  const [showWinnerModal, setShowWinnerModal] = useState(false);
  const [currentRound, setCurrentRound] = useState(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [biddingStarted, setBiddingStarted] = useState(false);
  const [currentBid, setCurrentBid] = useState(0);
  const [bidders, setBidders] = useState(Array.from({ length: 6 }, () => 0));
  const [winningBidder, setWinningBidder] = useState(null);
  const [points, setPoints] = useState(Array.from({ length: 6 }, () => ({ value: 2500, editable: false }))); // Initial points for each team
  const [overallWinner, setOverallWinner] = useState(null);
  const [isUnsold, setIsUnsold] = useState(false); // To track if the item is unsold
  const [timer, setTimer] = useState(null);
  const [answersRevealed, setAnswersRevealed] = useState(false); // State variable to track answer revelation
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);

    // Display image preview
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  }

  const [roundData] = useState([
    {
      roundNumber: 1,
      questions: [
        { id: 1, question: `In the context of ecological succession, which type of succession occurs on a newly formed substrate devoid of soil?
        A) Primary succession
        B) Secondary succession
        C) Climax succession
        D) Pioneer succession`, 
        answer: "D) Pioneer succession",
         initialBid: 100, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_a1ETs0MXAgjzCBGl9XaEPJV9aBu-07wOCSZYbmnilA&s" },

        { id: 2, question: `Which of the following accurately describes the relationship between producers and consumers in an ecosystem?
        A) Producers consume energy, while consumers produce energy.
        B) Producers are herbivores, while consumers are autotrophs.
        C) Producers are plants, while consumers are animals.
        D) Producers and consumers have no ecological relationship.`,
         answer: "C) Producers are plants, while consumers are animals.", 
         initialBid: 150,
          image: "https://i.pinimg.com/736x/b1/f2/d0/b1f2d0f3259d2d61d7a9bd4cc713ed43.jpg" },


        { id: 3, question: `Which value of biodiversity is associated with the potential future use of genetic resources for medicine and biotechnology?
        A) Consumptive use value
        B) Option value
        C) Social value
        D) Ethical value`, answer: "B) Option value", 
        initialBid: 200, image: "https://youthincmag.com/wp-content/uploads/2024/01/26525830_7177429.jpg" },
        

        { id: 4, question: `The phenomenon of eutrophication in water bodies is primarily caused by an influx of:
        A) Heavy metals
        B) Pathogenic microorganisms
        C) Nutrients such as nitrogen and phosphorus
        D) Organic pollutants`, answer: "C) Nutrients such as nitrogen and phosphorus", initialBid: 200, image: "https://www.researchgate.net/publication/355880886/figure/fig1/AS:1086061132423260@1635948560820/Eutrophication-process-62.png" },

        { id: 5, question:  `Which of the following pollutants contributes most significantly to indoor air pollution?
        A) Carbon dioxide
        B) Radon
        C) Ozone
        D) Nitrogen dioxide`, 
        answer: "B) Radon", initialBid: 200, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPf2FaEwebGgeBalK54cAD14t5iAZzox69P4DQjy5Icw&s" },



      ]
    },
    {
      roundNumber: 2,
      questions: [
        { id: 6, question: `Water logging and salinity are common problems associated with:
        A) Deforestation and soil erosion, leading to loss of watershed integrity.
        B) Overgrazing and agricultural irrigation practices, altering soil composition.
        C) Industrial pollution and discharge, contaminating groundwater reserves.
        D) Urbanization and construction activities, disrupting natural drainage systems.`,
         answer: "D) Urbanization and construction activities, disrupting natural drainage systems.",
          initialBid: 200, image: "https://c.ndtvimg.com/2019-08/94lqfmlg_mumbai-rain-afp_625x300_05_August_19.jpg" },

        { id: 7, question: `Environmental ethics primarily addresses:
        A) The economic impacts of environmental policies on local communities.
        B) The moral and philosophical dimensions of human interactions with nature.
        C) The legal framework governing environmental protection and conservation.
        D) The technological advancements enhancing environmental sustainability.`
        , answer: "B) The moral and philosophical dimensions of human interactions with nature.", 
        initialBid: 300, image: "https://www.stmichaeluniversity.com/wp-content/uploads/2023/07/ambiental.jpg" },


        { id: 8, question:  `Climate change adaptation strategies focus on:
        A) Reducing greenhouse gas emissions to mitigate the impacts of global warming.
        B) Enhancing resilience and adaptive capacity to cope with changing environmental conditions.
        C) Expanding renewable energy infrastructure to reduce dependency on fossil fuels.
        D) Implementing geoengineering technologies to manipulate Earth's climate system.`,
         answer: "B) Enhancing resilience and adaptive capacity to cope with changing environmental conditions.", initialBid: 300, image: "https://www.acs.org/content/acs/en/education/resources/highschool/chemmatters/articles/what-is-the-story-with-climate-change/_jcr_content/mainContent/image_copy_copy_copy.img.jpg/1679271255741.jpg" },

        { id: 9, question: `HIV/AIDS affects human populations and the environment by:
        A) Exacerbating poverty and inequality, leading to environmental degradation.
        B) Increasing healthcare expenditures and diverting resources from environmental conservation.
        C) Reducing population growth rates and alleviating pressure on natural resources.
        D) Promoting awareness and education about reproductive health and family planning.`, answer: "A) Exacerbating poverty and inequality, leading to environmental degradation.", initialBid: 300, image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Red_Ribbon.svg/1200px-Red_Ribbon.svg.png" },

        { id: 10, question: `The role of information technology (IT) in environmental management primarily involves:
        A) Facilitating data collection and analysis for monitoring environmental indicators.
        B) Developing advanced modeling techniques to predict the impacts of climate change.
        C) Improving communication and collaboration among stakeholders involved in conservation efforts.
        D) Exploiting digital platforms for greenwashing and deceptive marketing practices.`, answer: "A) Facilitating data collection and analysis for monitoring environmental indicators.", initialBid: 300, image: "https://bsybeedesign.com/wp-content/uploads/2023/09/Featured-Image-9.jpg" },
      ]
    },
    {
      roundNumber: 3,
      questions: [
        { id: 11,
          question: ` I am the silent orchestrator of life's symphony, balancing the harmony of nature. Without me, chaos reigns. What am I?
       `,         answer: "Ecological balance",
         initialBid: 200, image: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/IPLHeadshot2024/190.png" },

        { id: 12,
          question: `I am the silent assassin of the seas, poisoning the lifeblood of our planet. My victims suffer in silence beneath the waves. What am I?
       `,         answer: "Ocean acidification",
         initialBid: 200, image: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/IPLHeadshot2024/190.png" },

        { id: 13,
          question: ` I am the silent witness to the earth's history, etched in layers beneath the surface. My riches tell tales of ancient civilizations and forgotten worlds. What am I?
       `,         answer: "Mineral deposits",
         initialBid: 200, image: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/IPLHeadshot2024/190.png" },

        { id: 14,
           question: `Riddle: I am the shadow of progress, cast by the glaring light of human ambition. My depths hold the secrets of our past, present, and future. What am I?
        `,         answer: "Environmental degradation",
          initialBid: 200, image: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/IPLHeadshot2024/190.png" },

          { id: 15,
            question: `Riddle: I am the exponential force, multiplying with each passing moment. My impact reverberates through ecosystems, shaping the destiny of nations. What am I?
         `,         answer: "Population growth",
           initialBid: 200, image: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/IPLHeadshot2024/190.png" },

           
      ]
      },{
        roundNumber: 3,
        questions: [
          { id: 16,
            question: `
         `,         answer: "non-governmental organization",
           initialBid: 200, image: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/IPLHeadshot2024/190.png" },
  
          { id: 17,
            question: `
         `,         answer: "chipko movement",
           initialBid: 200, image: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/IPLHeadshot2024/190.png" },
  
          { id: 18,
            question: `
         `,         answer: "pollution control block",
           initialBid: 200, image: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/IPLHeadshot2024/190.png" },
  
          { id: 19,
             question: `
          `,         answer: "biotechnology",
            initialBid: 200, image: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/IPLHeadshot2024/190.png" },
  
            { id: 20,
              question: `
           `,         answer: "water scarcity",
             initialBid: 200, image: "https://bcciplayerimages.s3.ap-south-1.amazonaws.com/ipl/IPLHeadshot2024/190.png" },
  
             
        ]
        },
  ]);

  useEffect(() => {
    if (currentQuestionIndex >= roundData[currentRound - 1].questions.length) {
      // Auction completed for all questions in the current round
      if (currentRound < roundData.length) {
        // Move to the next round if available
        setCurrentRound(currentRound + 1);
        setCurrentQuestionIndex(0);
        setBiddingStarted(false);
        setIsUnsold(false);
      } else {
        // All rounds completed, determine the overall winner
        const winningTeamIndex = points.findIndex(point => point.value === Math.max(...points.map(point => point.value)));
        setOverallWinner(winningTeamIndex);
        setShowWinnerModal(true);
      }
    }
  }, [currentQuestionIndex, points, roundData, currentRound]);



  // Function to format time in minutes:seconds format
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const startBidding = () => {
    setBiddingStarted(true);
    setCurrentBid(roundData[currentRound - 1].questions[currentQuestionIndex].initialBid);
    setIsUnsold(false); // Resetting to false when bidding starts
  };

  const toggleAnswerRevelation = () => {
    setAnswersRevealed(!answersRevealed);
  };

  const handleBid = (teamIndex) => {
    const newBid = currentBid + 50;
    if (bidders[teamIndex] >= newBid) {
      alert("Your bid must be higher than the current bid!");
      return;
    }
    const updatedBidders = [...bidders];
    updatedBidders[teamIndex] = newBid;
    setBidders(updatedBidders);
    setCurrentBid(newBid);
    setIsUnsold(false); // Resetting to false when a bid is made
  };

  const endAuction = () => {
    if (isUnsold) {
      // If the item is marked as unsold, simply move to the next question
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setBiddingStarted(false);
      setIsUnsold(false); // Resetting to false for the next question
    } else {
      const winningTeamIndex = bidders.indexOf(Math.max(...bidders));
      setWinningBidder(winningTeamIndex);
      const updatedPoints = [...points];
      setPoints(updatedPoints);
      
      // Start the timer when the auction ends
      startTimer();
    }
  };
  const startTimer = () => {
    const timeLimit = 60; // Set a time limit of 60 seconds for bidding (adjust as needed)
    setTimer(timeLimit);
  
    // Decrement timer every second
    const interval = setInterval(() => {
      setTimer(prevTime => {
        if (prevTime === 0) {
          clearInterval(interval); // Stop the timer if time runs out
          endAuction(); // Trigger function to end the auction
          return 0; // Return 0 when timer reaches 0
        } else {
          return prevTime - 1; // Decrement timer if it's not 0 yet
        }
      });
    }, 1000);
  
    // Clear interval when component unmounts or bidding ends
    return () => clearInterval(interval);
  };
    
  const adjustPoints = (index, value) => {
    const updatedPoints = [...points];
    updatedPoints[index].value += value;
    setPoints(updatedPoints);
  };

  const toggleEditable = (index) => {
    const updatedPoints = [...points];
    updatedPoints[index].editable = !updatedPoints[index].editable;
    setPoints(updatedPoints);
  };

  const handleInputChange = (index, event) => {
    const updatedPoints = [...points];
    updatedPoints[index].value = parseInt(event.target.value) || 0;
    setPoints(updatedPoints);
  };

  const handleNextQuestion = () => {
    // Resetting current bids of all bidders to 0
    const updatedBidders = bidders.map(() => 0);
    setBidders(updatedBidders);
  setAnswersRevealed(false);
    if (currentQuestionIndex < roundData[currentRound - 1].questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setBiddingStarted(false);
      setIsUnsold(false); // Resetting to false for the next question
      setWinningBidder(null); // Reset winning bidder info
    } else {
      if (currentRound < roundData.length) {
        // Move to the next round if available
        setCurrentRound(currentRound + 1);
        setCurrentQuestionIndex(0); // Reset to the first question of the next round
        setBiddingStarted(false);
        setIsUnsold(false); // Resetting to false for the next round
        setWinningBidder(null); // Reset winning bidder info
      } else {
        // Last round and no more questions left, show overall winner modal
        handleShowWinnerModal();
      }
    }
  };

  const handleTeamNameChange = (index, event) => {
    const updatedPoints = [...points]; // Create a copy of the points array
    updatedPoints[index].teamName = event.target.value; // Update the team name at the specified index
    setPoints(updatedPoints); // Update the points state with the modified team name
  };
  
  const createPoppers = () => {
    const popperCount = 10; // Number of poppers to create
    const poppers = [];
  
    for (let i = 0; i < popperCount; i++) {
      const popper = (
        <div
          key={i}
          className="popper"
          style={{
            top: `${Math.random() * 100}vh`, // Random top position
            left: `${Math.random() * 100}vw`, // Random left position
          }}
        />
      );
      poppers.push(popper);
    }
  
    return poppers;
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setBiddingStarted(false);
      setIsUnsold(false); // Resetting to false for the previous question
      setWinningBidder(null); // Reset winning bidder info
    } else {
      if (currentRound > 1) {
        setCurrentRound(currentRound - 1);
        setCurrentQuestionIndex(roundData[currentRound - 2].questions.length - 1); // Set to the last question of the previous round
        setBiddingStarted(false);
        setIsUnsold(false); // Resetting to false for the previous round
        setWinningBidder(null); // Reset winning bidder info
      }
    }
  };

  const createFallingSheets = () => {
    const sheetCount = 20; // Number of silver and gold foils

    const sheets = [];

    for (let i = 0; i < sheetCount; i++) {
      // Randomly determine if it's a silver or gold foil
      const isGold = Math.random() < 0.5;

      // Random position, size, and animation duration for each foil
      const style = {
        top: `${Math.random() * 100}vh`,
        left: `${Math.random() * 100}vw`,
        width: isGold ? '5px' : '3px',
        height: isGold ? '20px' : '15px',
        background: isGold ? 'gold' : 'silver',
        animationDuration: `${Math.random() * 5 + 3}s`, // Random animation duration between 3 to 8 seconds
      };

      const sheet = (
        <div
          key={i}
          className="foil absolute"
          style={style}
        />
      );

      sheets.push(sheet);
    }

    return sheets;
  };

  const handleShowWinnerModal = () => {
    // Find the team with the highest points
    const highestPoints = Math.max(...points.map(point => point.value));
    const winningTeamIndex = points.findIndex(point => point.value === highestPoints);
    setOverallWinner(winningTeamIndex);
    setShowWinnerModal(true);
  };

  const markAsUnsold = () => {
    setIsUnsold(true); // Set the item as unsold
    
    if (currentQuestionIndex + 1 < roundData[currentRound - 1].questions.length) {
      // If there are more questions in the current round, move to the next question
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // If there are no more questions in the current round
      if (currentRound < roundData.length) {
        // Move to the next round if available
        setCurrentRound(currentRound + 1);
        setCurrentQuestionIndex(0); // Reset to the first question of the next round
      }
    }
  };

  return (
    <div className=" top-0 left-0 w-full h-full flex items-center justify-center bg-green-50 p-18">
      <div className="text-center">
        <h1 className="text-3xl font-semibold mb-4 text-green-900">Eco-Auction</h1>
        {currentRound === 1 && currentQuestionIndex === 0 ? (
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4 text-green-900">ROUND 1</h2>
          <p className="text-lg mb-2 text-green-800">Get ready for Round 1!</p>
        </div>
      ) : null}
      
      {currentRound === 1 && currentQuestionIndex >= roundData[currentRound - 1].questions.length ? (
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4 text-green-900">Round {currentRound} Ended</h2>
          <p className="text-lg mb-2 text-green-800">All questions in Round {currentRound} have been auctioned.</p>
        </div>
      ) : null}

      {currentRound === 2 && currentQuestionIndex === 0 ? (
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4 text-green-900">ROUND 2</h2>
          <p className="text-lg mb-2 text-green-800">Get ready for Round 2!</p>
        </div>
      ) : null}
        {currentQuestionIndex < roundData[currentRound - 1].questions.length ? (
          <div>
            {/* Show image before bidding */}
            {!biddingStarted && <img src={roundData[currentRound - 1].questions[currentQuestionIndex].image} alt="Question Image" className="mb-4 full mx-auto w-100 h-40 object-cover" />}
            {biddingStarted ? (
              <div>
                {/* Show image during bidding */}
                {biddingStarted && (
    // Show image during bidding
    <img src={roundData[currentRound - 1].questions[currentQuestionIndex].image} alt="Question Image" className="mb-4 rounded-full mx-auto w-48 h-48 object-cover" />
  )}

  <p className="text-lg mb-2 text-green-800">Current Bidding Amount: ${currentBid}</p>
  <div className="flex flex-wrap justify-center">
    {bidders.map((bid, index) => (
      <button
        key={index}
        onClick={() => handleBid(index)}
        className={`text-navy-900 font-semibold py-2 px-4 rounded mb-4 mr-4 shadow-md bg-green-200 hover:bg-green-300 hover:text-navy-800`}
      >
        Bid for Team {index + 1}
      </button>
    ))}
  </div>
  <button onClick={endAuction} className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded shadow-md">
    End Auction
  </button>
</div>
            ) : (
              <div>
                <button onClick={startBidding} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded shadow-md">
                  Start Bidding
                </button>
                <button onClick={markAsUnsold} className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded shadow-md ml-4">
                  Mark as Unsold
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4 text-green-900">Round {currentRound} Ended</h2>
            <p className="text-lg mb-2 text-green-800">All questions in Round {currentRound} have been auctioned.</p>
          </div>
        )}
        {winningBidder !== null && (
          <div><br/>
             <p className="text-lg mt-4 text-green-800">Team {winningBidder + 1} won the auction for Question {roundData[currentRound - 1].questions[currentQuestionIndex].id}!</p><br/>
            <div className="bg-yellow-200 rounded-lg p-4">
              <p className="text-3xl mt-4 text-green-800">{roundData[currentRound - 1].questions[currentQuestionIndex].question}</p>
              <div>
      <h2>Upload a Photo</h2>
      <input
        type="file"
        accept="image/*" // Specify accepted file types (e.g., images)
        onChange={handleFileSelect}
      />
      {selectedFile && (
        <div class="flex justify-center items-center h-screen">
          {imagePreview && (
            <img src={imagePreview} className='justify center' alt="Selected" width="900" />
          )}
        </div>
      )}
    </div>
            </div>
            <br/>
            
{/* Conditionally render the answer section */}
{answersRevealed && (
      <div className="bg-gray-200 rounded-lg p-4">
        <p className="text-3xl mt-4 text-green-800">Answer: {roundData[currentRound - 1].questions[currentQuestionIndex].answer}</p>
      </div>
    )}
    <br/>
<button onClick={toggleAnswerRevelation} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow-md ml-4">
  {answersRevealed ? 'Hide Answers' : 'Reveal Answers'}
</button>


            <div className="mt-4">
            <button onClick={handlePrevQuestion} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow-md ml-4">
                  Previous
                </button>
                &emsp;&emsp;&emsp;&emsp;
              <button onClick={() => adjustPoints(winningBidder, currentBid)} className="px-2 py-1 bg-green-600 hover:bg-green-700 text-white rounded mr-2 shadow-md">
                +{currentBid} Points
              </button>
              <button onClick={() => adjustPoints(winningBidder, -currentBid)} className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white rounded shadow-md">
                -{currentBid} Points
              </button>
              &emsp;&emsp;&emsp;&emsp;
                  <button onClick={handleNextQuestion} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded shadow-md ml-4">
                    Next
                  </button>
              <div>
              
            </div>
            </div>
            
          </div>
        )}
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-4 text-green-900">Results</h2>
          <table className="table-auto mx-auto bg-white rounded-lg overflow-hidden border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-green-400 to-blue-500 text-white">
                <th className="px-4 py-2">Team</th>
                <th className="px-4 py-2">Points</th>
                <th className="px-4 py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {points.map((teamPoints, index) => (
                <tr key={index} className={(index % 2 === 0) ? "bg-gradient-to-r from-green-100 to-blue-100" : "bg-gradient-to-r from-green-200 to-blue-200"}>
                <td className="border px-4 py-2">
                  {teamPoints.editable ? (
                    <input
                      type="text"
                      value={teamPoints.teamName}
                      onChange={(event) => handleTeamNameChange(index, event)}
                      className="border-b border-gray-400 focus:outline-none focus:border-black"
                    />
                  ) : (
                    <span>{teamPoints.teamName}</span>
                  )}
                </td>
                  <td className="border px-4 py-2">
                    {teamPoints.editable ? (
                      <input
                        type="number"
                        value={teamPoints.value}
                        onChange={(event) => handleInputChange(index, event)}
                        className="border-b border-gray-400 focus:outline-none focus:border-black"
                      />
                    ) : (
                      <span>{teamPoints.value}</span>
                    )}
                  </td>
                  <td className="border px-4 py-2">
                    <button onClick={() => toggleEditable(index)} className="text-blue-600 hover:text-blue-700 focus:outline-none">
                      {teamPoints.editable ? 'Save' : 'Edit'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button onClick={handleShowWinnerModal} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded mt-8 shadow-md">
          Show Winner
        </button>

        {/* Overall Winner Modal */}
        {showWinnerModal && overallWinner !== null && (
          <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center bg-black bg-opacity-50">
            {/* Render poppers */}
            {createFallingSheets()}
            {createPoppers()}
            <div className="bg-white p-8 rounded-lg shadow-xl">
              <h2 className="text-3xl font-semibold mb-4 text-green-900">Overall Winner</h2>
              <p className="text-lg text-green-800">Team {overallWinner + 1} is the overall winner!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
