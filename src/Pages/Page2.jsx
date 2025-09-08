import React, { useState, useRef, useEffect } from 'react';
import { useParams, useLocation, useNavigate, Navigate } from 'react-router-dom';
import Client from '../components/Client';
import Editor from '../components/Editor';
import { initSocket } from '../Socket';
import { ACTIONS } from '../Actions';
import toast from 'react-hot-toast';

const Page2 = () => {
  const socketRef = useRef(null);
  const location = useLocation();
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);

  useEffect(() => {
    // Don't try to connect if userName isn't available
    if (!location?.state?.userName) return;

    let mounted = true;

    const init = async () => {
      try {
        socketRef.current = await initSocket();
      } catch (err) {
        console.error('initSocket error', err);
        toast.error('Failed to initialize socket');
        navigate('/', { replace: true });
        return;
      }

      const handleErrors = (e) => {
        console.error('socket error', e);
        toast.error('Socket connection failed, try again later.');
        navigate('/', { replace: true });
      };

      socketRef.current.on('connect_error', handleErrors);
      socketRef.current.on('connect_failed', handleErrors);

      // Join the room
      socketRef.current.emit(ACTIONS.JOIN, {
        roomId,
        username: location.state.userName,
      });

      // When server sends the list of clients after join
      socketRef.current.on(ACTIONS.JOINED, ({ Clients: joinedClients, userName }) => {
        if (!mounted) return;
        if (userName && userName !== location.state.userName) {
          toast.success(`${userName} joined the room.`);
        }
        if (Array.isArray(joinedClients)) setClients(joinedClients);
      });

      // When someone disconnects
      socketRef.current.on(ACTIONS.DISCONNECTED, ({ socketId, userName }) => {
        if (!mounted) return;
        setClients((prev) => prev.filter((c) => c.socketId !== socketId));
        if (userName) toast.success(`${userName} left the room.`);
      });

      // (Optional) handle other server events here (CODE_CHANGE, SYNC_CODE, etc.)
    };

    init();

    return () => {
      mounted = false;
      // remove listeners and disconnect
      if (socketRef.current) {
        socketRef.current.off(ACTIONS.JOINED);
        socketRef.current.off(ACTIONS.DISCONNECTED);
        socketRef.current.off('connect_error');
        socketRef.current.off('connect_failed');
        socketRef.current.disconnect();
      }
    };
  }, [roomId, location?.state?.userName, navigate]);

  if (!location?.state?.userName) {
    // userName missing -> redirect back to home
    return <Navigate to="/" replace />;
  }

  const copyInviteLink = async () => {
    const invite = `${window.location.origin}/editor/${roomId}`;
    try {
      await navigator.clipboard.writeText(invite);
      toast.success('Invite link copied to clipboard');
    } catch (e) {
      toast.error('Failed to copy invite link');
    }
  };

  const leaveRoom = () => {
    socketRef.current?.disconnect();
    navigate('/', { replace: true });
  };

  return (
    <div className="mw">
      <div className="aside">
        <div className="ai">
          <h3>Connected</h3>
          <div className="cl">
            {clients.length === 0 ? (
              <div className="empty">No one else is connected</div>
            ) : (
              clients.map((client) => (
                <Client key={client.socketId} userName={client.userName} />
              ))
            )}
          </div>
        </div>

        <div className="btn-section">
          <button className="btn copy" onClick={copyInviteLink}>
            Copy Invite Link
          </button>
          <button className="btn leave" onClick={leaveRoom}>
            Leave
          </button>
        </div>
      </div>

      <div className="ew">
        <Editor roomId={roomId} socketRef={socketRef} />
      </div>
    </div>
  );
};

export default Page2;
