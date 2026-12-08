'use client'

// React/nextjs
import React, { useEffect, useState } from 'react';

// Redux
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { toggleLoading } from '@/redux/reducers/elementsSlice';
import { fetchSelectedSingleUser, toggleAuthUser } from '@/redux/reducers/userReducer';
import { fetchAllMessagesOfARoom } from '@/redux/reducers/messageReducer';

// Components
import Chat from '@/components/user/Chat/Chat';

// Hooks
import useMediaQuery from '@/hooks/useMediaQuery';

// Config/utils
import axios from '@/config/axios';

// Types
import { UserRoleEnum } from '@/types/enums';
import { useRouter } from 'next/navigation';
import { AuthUserInfoInterface } from '@/types/redux/userInterface';
import { TError } from '@/types/elements';
import { useToast } from '@/lib/ToastProvider';

function ChatIndex() {
  let isMounted: boolean = true;
  const [receiverId, setReceiver] = useState<number | null>(null);
  const dispatch = useAppDispatch();
  const { addToast } = useToast();
  const router  = useRouter();
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const isBreakpoint = useMediaQuery(786);

  const authUserInfo = useAppSelector((state) => state.user.authUserInfo);
  const currentRoomId = useAppSelector((state) => state.message.currentRoomId);

  const seenAllMessagesOfTheRoom = async (roomId: number) => {
    try {
      await axios.put(`/message/seen`, { roomId });
    } catch (error: unknown) {
      console.error(error);
      if ((error as TError)?.response?.data?.msg) {
        addToast((error as TError)?.response?.data?.msg || "An error occurred while marking messages as seen. Please try again.", 'error');
      }
    }
  };

  // Check authentication and fetch previous messages
  useEffect(() => {
    if (isMounted && authUserInfo.id) {
      const params = new URLSearchParams(window.location.search);
      const newReceverId = params.get('receiverId');
      if (newReceverId !== null) {
        const receiverIdInt: number = parseInt(newReceverId, 10);
        setReceiver(receiverIdInt);
        (async () => {
          await Promise.all([
            dispatch(fetchSelectedSingleUser(receiverIdInt)),
            dispatch(fetchAllMessagesOfARoom({ receiverId: receiverIdInt, senderId: parseInt(String(authUserInfo?.id), 10) })),
            // seen all message
          ]);
        })();
        isMounted = false;
      } else {
        router.push('/');
      }
    }
  }, [authUserInfo]);

  useEffect(() => {
    if (currentRoomId) {
      seenAllMessagesOfTheRoom(currentRoomId);
    }
  }, [currentRoomId]);

  useEffect(() => {
    if (isMounted) {
      dispatch(toggleLoading(true));
      const user = localStorage.getItem('user');
      // console.log(user);
      if (user === null) {
        dispatch(toggleAuthUser(false));
        router.push('/user/login');
      } else {
        dispatch(toggleAuthUser(true));
        const userData = JSON.parse(user) as AuthUserInfoInterface;
        if (userData?.role === UserRoleEnum.ADMIN) {
          router.push('/admin');
        }
      }
      dispatch(toggleLoading(false));
    }
  }, []);


  // For mobile screen
  if (isBreakpoint) {
    return <Chat receiverId={receiverId} authUserInfo={authUserInfo} />;
  }
  // For desktop screen
  return (
    <div className="container">
    <Chat receiverId={receiverId} authUserInfo={authUserInfo} />
  </div>
  );
}

export default ChatIndex;
