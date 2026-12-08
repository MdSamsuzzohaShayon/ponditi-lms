'use client'


// React/next
import { useEffect } from 'react';

// Components
import Detail from '@/components/user/Detail';

// Config/utils
import { userDashboardSidebarList } from '@/config/keys';

// Redux
import { toggleLoading } from '@/redux/reducers/elementsSlice';
import { toggleAuthUser } from '@/redux/reducers/userReducer';
import { fetchAllRequestedSCOU } from '@/redux/reducers/scheduledclassReducer';
import { useAppSelector, useAppDispatch } from '@/redux/store';
import { useRouter } from 'next/navigation';
import { UserRoleEnum } from '@/types/enums';
import styles from '@/styles/User.module.scss';

// Destrecture
const { CLASS_SCHEDULED, PROFILE, STUDENT_OR_TEACHER_REQUESTS, REJECTED } = userDashboardSidebarList;

function User() {

  // Hooks
  let isMounted = false;
  const router = useRouter();
  const dispatch = useAppDispatch();

  // State
  const selectedContent = useAppSelector((state) => state.user.selectedContent);
  const authUserInfo = useAppSelector((state) => state.user.authUserInfo);
  const currentUser = useAppSelector((state) => state.user.currentUser);

  useEffect(() => {
    if (isMounted === false) {
      dispatch(toggleLoading(true));
      const user = localStorage.getItem('user');
      // console.log(user);
      if (user === null) {
        dispatch(toggleAuthUser(false));
        router.push('/user/login');
      } else {
        dispatch(toggleAuthUser(true));
        const userData = JSON.parse(user);
        if (userData.role === UserRoleEnum.ADMIN) {
          router.push('/admin');
        }
      }
      dispatch(toggleLoading(false));
    }
    isMounted = true;
  }, []);

  useEffect(() => {
    if (authUserInfo.id) {
      dispatch(fetchAllRequestedSCOU(authUserInfo.id));
    }
  }, [authUserInfo]);

  return (
    <main>
      <div className="user-dashboard d-flex">
        <div className="container">
          <Detail styles={styles} userDetail={currentUser} update search={false} userId={authUserInfo.id} />
        </div>
      </div>
    </main>
  );
}

export default User;
