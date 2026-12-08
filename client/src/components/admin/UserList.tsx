import React from 'react';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import axios from '@/config/axios';
import { toggleLoading } from '@/redux/reducers/elementsSlice';
import { scheduledclassStatus } from '@/config/keys';
import { setSelectedTabElement } from '@/redux/reducers/adminReducer';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/redux/store';
import { useToast } from '@/lib/ToastProvider';
import { TError } from '@/types/elements';
import error from '@/app/error';

const { APPROVED, REJECTED, PENDING } = scheduledclassStatus;

// @ts-ignore
function UserList(props) {
  const dispatch = useDispatch();
  const router = useRouter();
  const { addToast } = useToast();

  const adminUserTabElement = useAppSelector((state) => state.admin.adminUserTabElement);

  const rejectedUserHandler = async (e: React.SyntheticEvent, userId: number) => {
    e.preventDefault();
    try {
      dispatch(toggleLoading(true));
      // console.log(userId);
      const response = await axios.put(`/user/reject/${userId}`);
      // console.log(response);
      if (response.status === 202) {
        addToast('User rejected successfully', 'success');
      }
    } catch (error: unknown) {
      console.error(error);
      if ((error as TError)?.response?.data?.msg) {
        addToast((error as TError)?.response?.data?.msg || 'An error occurred while rejecting user. Please try again.', 'error');
      }
      if ((error as TError)?.response?.status === 401 || (error as TError)?.response?.status === 405) {
        window.localStorage.removeItem('user');
        router.push('/admin/login');
      }
    } finally {
      // console.log('finally');
      dispatch(toggleLoading(false));
    }
  };

  const acceptUserHandler = async (e: React.SyntheticEvent, userId: number) => {
    e.preventDefault();
    try {
      dispatch(toggleLoading(true));
      const response = await axios.put(`/user/accept/${userId}`);
      if (response.status === 202) {
        addToast('User accepted successfully', 'success');
      }
    } catch (error: unknown) {
      console.error(error);
      if ((error as TError)?.response?.data?.msg) {
        addToast((error as TError)?.response?.data?.msg || 'An error occurred while accepting user. Please try again.', 'error');
      }
      if ((error as TError)?.response?.status === 401 || (error as TError)?.response?.status === 405) {
        window.localStorage.removeItem('user');
        router.push('/admin/login');
      }
      if ((error as TError)?.response?.status === 401 || (error as TError)?.response?.status === 405) {
        window.localStorage.removeItem('user');
        router.push('/admin/login');
      }
    } finally {
      // console.log('finally');
      dispatch(toggleLoading(false));
    }
  };



  const changeTabItemHandler = (e: React.SyntheticEvent, itemName: string) => {
    e.preventDefault();
    // console.log({ selectedTabElement, itemName });
    dispatch(setSelectedTabElement(itemName));
  };

  return (
    <div className="UserList">
      <h1>User List</h1>

      <ul className="nav nav-pills bg-danger">
        {adminUserTabElement.map((aut) => (
          <li key={aut.id} className="nav-item">
            <button
              type="button"
              className={aut.name === props.selectedTabElement ? 'nav-link rounded-1 text-capitalize active' : 'nav-link rounded-1 text-capitalize'}
              onClick={(e) => changeTabItemHandler(e, aut.name)}
            >
              {aut.text}
            </button>
          </li>
        ))}
      </ul>

      {props.allUserList.length > 0 ? (
        // @ts-ignore 
        props.allUserList.map((aul) => (
          <div className="row mt-2 border-bottom" key={aul.id}>
            <div className="col-md-4">{aul?.name}</div>
            <div className="col-md-4">
              <p>{aul?.phone}</p>
              <p>{aul?.email}</p>
            </div>
            <div className="col-md-4 justify-content-end d-flex flex-wrap align-items-center">
              <button className=" mx-1 w-fit h-fit bg-transparent border-0" type="button">
                <Link href={`/user/detail/?userId=${aul.id}`}>
                  <img src="/icons/detail.svg" width={20} alt="" />
                </Link>
              </button>
              {aul.isActive === PENDING && (
                <>
                  <button className=" mx-1 w-fit h-fit bg-transparent border-0" type="button" onClick={(e) => acceptUserHandler(e, aul.id)}>
                    <img src="/icons/tick.svg" width={20} alt="" />
                  </button>
                  <button className=" mx-1 bg-transparent border-0" type="button" onClick={(e) => rejectedUserHandler(e, aul.id)}>
                    <img src="/icons/reject.svg" width={20} alt="" />
                  </button>
                </>
              )}

              {aul.isActive === REJECTED && (
                <button className=" mx-1 w-fit h-fit bg-transparent border-0" type="button" onClick={(e) => acceptUserHandler(e, aul.id)}>
                  <img src="/icons/tick.svg" width={20} alt="" />
                </button>
              )}
            </div>
          </div>
        ))
      ) : (
        <div className="alert alert-danger">No user found</div>
      )}
      <style jsx>{`
        .props {
          width: 33%;
        }
      `}</style>
    </div>
  );
}

export default UserList;
