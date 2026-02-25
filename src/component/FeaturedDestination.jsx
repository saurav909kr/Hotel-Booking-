import React from "react";
import { roomsDummyData } from "../assets/assets";
import HotelCard from "./HotelCard";
import Title from "./Title";
import { useNavigate } from "react-router-dom";

function FeaturedDestination() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center px-6 py-20 md:px-16 lg:px-24 bg-slate-50">
      <Title
        title="Featured Destination"
        subtitle="Discover our handpicked selection
       of exceptional properties around the world, offering unparalleled luxuary and unforgettable experience."
      />

      <div className="flex flex-wrap item-center justify-center gap-6 mt-20">
        {roomsDummyData.slice(0, 4).map((room, index) => (
          <HotelCard key={room._id} room={room} index={index} />
        ))}
      </div>
      <button onClick={()=>{navigate('/room'); scrollTo(0,0)}}
        className='my-16 py-2 w-70 mx-auto text-sm font-medium border border-gray-300 rounded bg-white hover:bg-gray-500 tranistion-all cursor-pointer'
      >
        View All Destination
      </button>
    </div>
  );
}

export default FeaturedDestination;
