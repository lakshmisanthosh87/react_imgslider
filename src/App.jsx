import React from "react";
import ImageSlider from "./Imgslider/index.jsx";



function App() {
  return (
    <div>
      <ImageSlider
        url="https://picsum.photos/v2/list"
        limit={5}
      />
    </div>
  );
}

export default App;
