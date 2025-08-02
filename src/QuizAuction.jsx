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
