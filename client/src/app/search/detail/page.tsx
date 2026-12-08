'use client'

import React, { useEffect, useState } from 'react';
import Detail from '@/components/user/Detail';
import { fetchSelectedSingleUser } from '@/redux/reducers/userReducer';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { useRouter } from 'next/navigation';
import styles from '@/styles/User.module.scss';

function Index() {
  let isMounted = false;
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [userId, setUserId] = useState<number>(0);

  const selectedUser = useAppSelector((state) => state.user.selectedUser);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const newUserId = params.get('userId');
    if (newUserId) {
      const userIdInt = parseInt(newUserId, 10);
      setUserId(userIdInt);
      if (isMounted === false) {
        (async () => {
          await dispatch(fetchSelectedSingleUser(userIdInt));
        })();
        isMounted = true;
      }
    } else {
      router.push('/');
    }
  }, []);
  return (
    <main>
      <div className="container">
        <Detail styles={styles} userDetail={selectedUser} userId={userId} update={false} search />
      </div>
    </main>
  );
}

export default Index;
