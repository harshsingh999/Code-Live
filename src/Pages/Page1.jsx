import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

const Page1 = () => {

   const Navigate = useNavigate();
    
  const [roomId, setRoomId] = useState("");
  const [userName, setUserName] = useState("");

  const createNewRoom = (e) => {
    e.preventDefault();
    const id = uuidv4(); 
    setRoomId(id);
    toast.success('Created a  New Room');
  };

  const joinNewRoom = () => {
    if(!roomId || !userName){
        toast.error('Room Id and Username is Required');
        return;
    }
    Navigate(`/editor/${roomId}`, {
  state: {
    userName,
  },
});

  }

  const handleInputEnter = (e) =>{
    if(e.code==='Enter'){
        joinNewRoom();
    }
  }

  return (
    <div className="hpw">
      <div className="fw">
        <h4 className="A3">Lorem ipsum dolor sit amet consectetur.</h4>
        <div className="ig">
          <input
            type="text"
            className="ib"
            placeholder="roomId"
            onChange={(e) => setRoomId(e.target.value)}
            value={roomId}
            onKeyUp={handleInputEnter}
            
          />

          <input
            type="text"
            className="ib"
            placeholder="userName"
            onChange={(e) => setUserName(e.target.value)}
            value={userName}
            onKeyUp={handleInputEnter}
           
          />

          <button  onClick={joinNewRoom} className="jbtn btn">
            Join
          </button>
          <button onClick={createNewRoom} className="cbtn btn">Create Room</button>
        </div>
      </div>
    </div>
  );
};

export default Page1;
