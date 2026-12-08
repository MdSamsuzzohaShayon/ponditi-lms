'use client'

// React/next
import React, { useEffect } from 'react';

// Redux
import { toggleLoading } from '@/redux/reducers/elementsSlice';
import { initialSearchParams, setSearchParams, setSearchUserList, setSearchAllUserList, setRPTotalPage } from '@/redux/reducers/searchReducer';
import { fetchAllClassTypes, setClasstypeList } from '@/redux/reducers/classtypeReducer';
import { fetchAllSubjects, setSubjectList } from '@/redux/reducers/subjectReducer';
import { fetchAllTuitionms, setTuitionmList } from '@/redux/reducers/tuitionmReducer';
import { useAppSelector, useAppDispatch } from '@/redux/store';

// Types
import { SearchParamsInterface } from '@/types/redux/searchInterface';

// Components
import SearchForm from '@/components/search/SearchForm';
import SearchResult from '@/components/search/SearchResult';
import Loader from '@/components/elements/Loader';

// Config/utils
import axios from '@/config/axios';
import { UserRoleEnum } from '@/types/enums';
import { useRouter } from 'next/navigation';
import { useToast } from '@/lib/ToastProvider';

// Page component
function SearchIndex() {
  let isMounted = false;
  const router = useRouter();
  const { addToast } = useToast();

  // Hooks
  const dispatch = useAppDispatch();

  // Redux state
  const searchParams = useAppSelector((state) => state.search.searchParams);
  const isLoading = useAppSelector((state) => state.elements.isLoading);
  const rpStart = useAppSelector((state) => state.search.rpStart); // rp = result pagination
  const rpTotal = useAppSelector((state) => state.search.rpTotal);

  // Search on mount
  const initialSearchUsers = async () => {
    try {
      dispatch(toggleLoading(true));
      const response = await axios.get('/search/teacher', {
        params: searchParams,
      });
      // console.log(response);
      if (response.status === 200) {
        dispatch(setSearchAllUserList(response.data.teachers));
        const displayableItems = response.data.teachers.slice(rpStart, rpTotal);
        dispatch(setSearchUserList(displayableItems));
        dispatch(setRPTotalPage(Math.ceil(response.data.teachers.length / rpTotal)));
      }
    } catch (error: unknown) {
      console.error(error);
      addToast('An error occurred while fetching search results', 'error');
    } finally {
      dispatch(toggleLoading(false));
    }
  };

  const fetchData = async () => {
    if (isMounted === false) {
      dispatch(toggleLoading(true));

      if (JSON.stringify(initialSearchParams) === JSON.stringify(searchParams)) {
        // Set local storage from home page
        const searchData = localStorage.getItem('search');
        if (searchData) {
          const searchParsedData: SearchParamsInterface = JSON.parse(searchData);
          // Search params validation

          if (!searchParsedData.TuitionmId) {
            addToast('You must need to select a tuition medium', 'error');
          }
          if (!searchParsedData.ClassTypeId) {
            addToast('You must need to select a class', 'error');
          }
          if (!searchParsedData.SubjectId) {
            addToast('You must need to select a subject', 'error');
          }

          dispatch(setSearchParams(searchParsedData));
        }

        (async () => {
          await Promise.all([dispatch(fetchAllClassTypes(null)), dispatch(fetchAllSubjects(null)), dispatch(fetchAllTuitionms(null))]);
        })();
      }
      // console.log(searchData);
      // set search params if there is no params availabl

      initialSearchUsers().catch((err) => console.log(err));
      dispatch(toggleLoading(false));
    }
    isMounted = true;
  };

  // Fetch class, subject, and tution medium if the logged in user is not teacher
  useEffect(() => {
    const user = window.localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      if (userData && userData.role === UserRoleEnum.TEACHER) {
        router.push('/');
      } else {
        fetchData();
      }
    } else {
      fetchData();
    }
  }, []);

  return (
    <main>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="search">
          <div className="container">
            <SearchForm fromHome={false} />
          </div>
          <section className="section section-2 search-result">
            <div className="container">
              <SearchResult />
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default SearchIndex;
