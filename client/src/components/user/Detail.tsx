'use client'

/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable no-param-reassign */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable prettier/prettier */
/* eslint-disable react/no-array-index-key */
/* eslint-disable @next/next/no-img-element */

// React and next import
import Link from 'next/link';
import React, { useRef } from 'react';
import { useRouter } from 'next/navigation';

// config and utils
import { scheduledclassStatus, AWS_S3_URL } from '@/config/keys';
import { locationSelection } from '@/utils/helper';
import axios from '@/config/axios';

// redux
import {
  setUpdatePart,
  setCurrentUser,
  setUpdateUser,
  resetUpdateUser,
} from '@/redux/reducers/userReducer';
import {
  toggleLoading,
} from '@/redux/reducers/elementsSlice';
import { setSelectedTuitionm } from '@/redux/reducers/tuitionmReducer';
import {
  setSelectedClasstype,
  setDisplayClassType,
} from '@/redux/reducers/classtypeReducer';
import { setSelectedSubject, setDisplaySubject } from '@/redux/reducers/subjectReducer';
import { setInitializeSchedule } from '@/redux/reducers/scheduledclassReducer';
import { useAppSelector, useAppDispatch } from '@/redux/store';

// types
import { DetailPropsInterface } from '@/types/pages/userPageInterface';
import { ClassAndSubjectInterface } from '@/types/pages/searchPageInterface';
import { ETuitionStyle, UserRoleEnum } from '@/types/enums';

// Components
import MakeStar from '../elements/MakeStar';
import { useToast } from '@/lib/ToastProvider';
import { TError } from '@/types/elements';



const { PENDING } = scheduledclassStatus;

function Detail({ userDetail, update, search, userId, styles }: DetailPropsInterface) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {addToast} = useToast();
  const imageInputEl = useRef<HTMLInputElement>(null);

  const userSubjects = useAppSelector((state) => state.user.userSubjects);
  const authUserInfo = useAppSelector((state) => state.user.authUserInfo);
  const userExamList = useAppSelector((state) => state.user.userExamList);
  const userReviews = useAppSelector((state) => state.user.userReviews);
  const userTuitionmList = useAppSelector((state) => state.user.userTuitionmList);
  const userClassTypes = useAppSelector((state) => state.user.userClassTypes);
  const searchParams = useAppSelector((state) => state.search.searchParams);
  const classtypeList = useAppSelector((state) => state.classtype.classtypeList);
  const subjectList = useAppSelector((state) => state.subject.subjectList);

  /* ────────── handlers — unchanged ────────── */

  const editPartToUpdateHandler = (epse: React.SyntheticEvent, partNum: number) => {
    epse.preventDefault();
    dispatch(setUpdatePart(partNum));

    if (partNum === 1) {
      dispatch(setDisplayClassType(true));
      dispatch(setDisplaySubject(true));

      // @ts-ignore
      dispatch(setSelectedTuitionm(userTuitionmList.map((ut) => ut.id)));
      // @ts-ignore
      dispatch(setSelectedClasstype(userClassTypes.map((ct) => ct.id)));
      // @ts-ignore
      dispatch(setSelectedSubject(userSubjects.map((us) => us.id)));
      dispatch(
        setUpdateUser({
          // @ts-ignore
          TuitionmId: userTuitionmList.map((ut) => ut.id),
          // @ts-ignore
          ClassTypeId: userClassTypes.map((ct) => ct.id),
          // @ts-ignore
          SubjectId: userSubjects.map((us) => us.id),
        }),
      );
    }
    window.localStorage.setItem('updatePart', partNum.toString());
    router.push(`/user/update/?userId=${userId}`);
  };

  const setStars = (see: React.SyntheticEvent, selectedStar: number) => {
    see.preventDefault();
    console.log('not able to set star', selectedStar);
  };

  const uploadImageHandler = () => {
    if (imageInputEl.current) {
      imageInputEl.current.click();
    }
  };

  const fileInputChangeHandler = async (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (!imageInputEl?.current?.files) {
      console.warn('No file has been uploaded!');
      return;
    }
    const fileExist = imageInputEl.current.files[0];
    if (fileExist) {
      if (fileExist.size / 8000 > 8000) {
        e.target.value = '';
        addToast('You must upload a file with less than 1 mega byte in size', 'error');
        return;
      }

      if (
        fileExist.type !== 'image/jpeg' &&
        fileExist.type !== 'image/png' &&
        fileExist.type !== 'image/jpg' &&
        fileExist.type !== 'image/gif'
      ) {
        e.target.value = '';
        addToast('Invalid file type, please use jpg or png file type', 'error');
        return;
      }

      const formData = new FormData();
      e.preventDefault();
      if (fileExist) {
        await formData.set('image', fileExist);
        try {
          dispatch(toggleLoading(true));
          const controller = new AbortController();
          const options = { signal: controller.signal };

          const response = await axios.put(
            `/user/updateimage/${authUserInfo.id}`,
            formData,
            options,
          );
          controller.abort();
          if (
            response.status === 202 ||
            response.status === 201 ||
            response.status === 200
          ) {
            dispatch(setCurrentUser({ image: response.data.image }));
            addToast('Image updated successfully', 'success');
            router.push('/user/dashboard');
          }
        } catch (error: unknown) {
          console.error(error);
          if ((error as TError)?.response?.data?.msg) {
            addToast((error as TError)?.response?.data?.msg || "An error occurred while updating the image. Please try again.", 'error');
          }
          if ((error as TError)?.response?.status === 401 || (error as TError)?.response?.status === 405) {
            window.localStorage.removeItem('user');
            router.push('/user/login');
          }
        } finally {
          dispatch(toggleLoading(false));
        }
      }
    }
  };

  const headToSendRequestHandler = (htsre: React.SyntheticEvent) => {
    htsre.preventDefault();

    if (!authUserInfo.id) {
      return router.push(`/user/register`);
    }

    const receiverId = userId;
    const classAndSubject: ClassAndSubjectInterface = {
      receiverId: parseInt(String(receiverId), 10),
    };
    if (searchParams.ClassTypeId === 0 || searchParams.ClassTypeId === null) {
      classAndSubject.ClassTypeId = classtypeList[1].id;
    } else {
      classAndSubject.ClassTypeId = searchParams.ClassTypeId;
    }
    if (searchParams.SubjectId === 0 || searchParams.SubjectId === null) {
      classAndSubject.SubjectId = subjectList[1].id;
    } else {
      classAndSubject.SubjectId = searchParams.SubjectId;
    }
    let tutionplace: string | null = ETuitionStyle.ONLINE;
    if (
      searchParams.tutionplace !== '' &&
      searchParams.tutionplace !== ETuitionStyle.ANY
    ) {
      tutionplace = searchParams?.tutionplace || null;
    }
    dispatch(setInitializeSchedule({ ...classAndSubject, tutionplace }));
    const searchData: string | null = window.localStorage.getItem('search');
    if (searchData) {
      const searchParsedData = JSON.parse(searchData);
      const newSearch = { ...searchParsedData, ...classAndSubject };
      window.localStorage.setItem('search', JSON.stringify(newSearch));
      router.push(`/search/request/?receiverId=${receiverId}`);
    }
    return null;
  };

  const toggleUserAvailableHandler = async (
    tuae: React.SyntheticEvent,
    isAvailable: boolean,
  ) => {
    tuae.preventDefault();
    try {
      dispatch(toggleLoading(true));
      const options = { headers: { 'Content-Type': 'application/json' } };
      const userObj = { isAvailable };
      const response = await axios.put(`/user/update/${userId}`, userObj, options);
      if (
        response.status === 202 ||
        response.status === 201 ||
        response.status === 200
      ) {
        window.localStorage.removeItem('updatePart');
        dispatch(setCurrentUser(userObj));
        dispatch(resetUpdateUser());
        router.push('/user/dashboard');
      }
    } catch (error: unknown) {
      console.error(error);
      if ((error as TError)?.response?.data?.msg) {
        addToast((error as TError)?.response?.data?.msg || "An error occurred while updating the availability. Please try again.", 'error');
      }
      if ((error as TError)?.response?.status === 401 || (error as TError)?.response?.status === 405) {
        window.localStorage.removeItem('user');
        router.push('/user/login');
      }
    } finally {
      dispatch(toggleLoading(false));
    }
  };

  /* ────────── render ────────── */

  return (
    <div className={styles.detail}>
      {userDetail && (
        <>
          {/* ═══════════ PROFILE HERO ═══════════ */}
          <section className={styles.profileCard}>
            <div className={styles.avatarWrap}>
              <div className={styles.avatarRing}>
                <img
                  src={
                    userDetail.image
                      ? `${AWS_S3_URL}/${userDetail.image}`
                      : '/img/default-img.jpg'
                  }
                  className={styles.avatar}
                  alt={userDetail.name || 'Profile'}
                />
              </div>
              {(authUserInfo.role === UserRoleEnum.STUDENT ||
                authUserInfo.role === UserRoleEnum.TEACHER) && (
                <button
                  type="button"
                  className={styles.uploadBtn}
                  onClick={uploadImageHandler}
                  aria-label="Upload profile image"
                >
                  <img src="/icons/camera.svg" className={styles.uploadIcon} alt="" />
                  <input
                    type="file"
                    className="d-none"
                    ref={imageInputEl}
                    onChange={fileInputChangeHandler}
                  />
                </button>
              )}
            </div>

            <div className={styles.profileInfo}>
              <div className={styles.roleBadge}>
                {userDetail.role === UserRoleEnum.TEACHER
                  ? '🎓 Tutor'
                  : userDetail.role === UserRoleEnum.STUDENT
                  ? '📚 Student'
                  : '⚙️ Administrator'}
              </div>
              <h1 className={styles.profileName}>{userDetail.name}</h1>
              {userDetail.role === UserRoleEnum.TEACHER && userDetail.experience && (
                <p className={styles.profileMeta}>
                  💼 {userDetail.experience} years experience
                </p>
              )}
              {userDetail.presentaddress && (
                <p className={styles.profileMeta}>
                  <img src="/icons/location.svg" alt="" className={styles.metaIcon} />
                  {userDetail.presentaddress.split('(')[0]}
                </p>
              )}
            </div>

            {update && userDetail?.role === UserRoleEnum.TEACHER && (
              <div className={styles.statusToggleWrap}>
                <p className={styles.statusLabel}>Availability</p>
                <div className={styles.statusToggle}>
                  <button
                    type="button"
                    onClick={(e) => toggleUserAvailableHandler(e, true)}
                    className={`${styles.statusBtn} ${
                      userDetail.isAvailable ? styles.statusOnActive : ''
                    }`}
                  >
                    On
                  </button>
                  <button
                    type="button"
                    onClick={(e) => toggleUserAvailableHandler(e, false)}
                    className={`${styles.statusBtn} ${
                      userDetail.isAvailable === false ? styles.statusOffActive : ''
                    }`}
                  >
                    Off
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* ═══════════ PENDING REVIEW ALERT ═══════════ */}
          {userDetail?.role && userDetail.isActive === PENDING && (
            <div className={styles.alertWarning}>
              <span className={styles.alertIcon}>⚠️</span>
              <div>
                <p className={styles.alertTitle}>Profile under review</p>
                <p className={styles.alertText}>
                  Your profile is under surveillance. Once all information is
                  verified, you&apos;ll be available in search results.
                </p>
              </div>
            </div>
          )}

          {/* ═══════════ ACTION BUTTONS ═══════════ */}
          {search && authUserInfo.role !== UserRoleEnum.TEACHER && (
            <div className={styles.actionRow}>
              <button
                type="button"
                className={styles.btnPrimary}
                onClick={(htsre) => headToSendRequestHandler(htsre)}
              >
                Send Request
              </button>
              <Link
                href={
                  !authUserInfo.id
                    ? `/user/register`
                    : `/user/chat/?receiverId=${userId}`
                }
                className={styles.btnSecondary}
              >
                💬 Chat
              </Link>
            </div>
          )}

          {/* ═══════════ PERSONAL DETAIL ═══════════ */}
          <section className={styles.infoCard}>
            <header className={styles.sectionHeader}>
              <div className={styles.sectionTitle}>
                <span className={styles.sectionIcon}>👤</span>
                <h2>Personal Detail</h2>
              </div>
              {update && (
                <button
                  className={styles.btnGhost}
                  type="button"
                  onClick={(epse) => editPartToUpdateHandler(epse, 2)}
                >
                  Edit
                </button>
              )}
            </header>

            <div className={styles.infoGrid}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Name</span>
                <span className={styles.infoValue}>{userDetail.name}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Email</span>
                <span className={styles.infoValue}>{userDetail?.email || '—'}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>District</span>
                <span className={styles.infoValue}>
                  {userDetail.district
                    ? userDetail.district[0].toUpperCase() +
                      userDetail.district.slice(1)
                    : '—'}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Present address</span>
                <span className={styles.infoValue}>
                  {userDetail.presentaddress
                    ? userDetail.presentaddress.split('(')[0]
                    : '—'}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Gender</span>
                <span className={styles.infoValue}>
                  {userDetail.gender || '—'}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>NID</span>
                <span className={styles.infoValue}>
                  {userDetail.id_proof && userDetail.id_proof !== ''
                    ? 'Uploaded'
                    : 'Not uploaded'}
                </span>
              </div>

              {/* Admin-only NID image */}
              {authUserInfo.role === UserRoleEnum.ADMIN && (
                <div className={`${styles.infoRow} ${styles.infoRowWide}`}>
                  <span className={styles.infoLabel}>NID Image</span>
                  <span className={styles.infoValue}>
                    {userDetail.id_proof ? (
                      <img
                        src={`${AWS_S3_URL}/${userDetail.id_proof}`}
                        alt="NID"
                        className={styles.nidImage}
                      />
                    ) : (
                      <span className={styles.infoValueMuted}>—</span>
                    )}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* ═══════════ TUITION DETAIL (tutor only) ═══════════ */}
          {userDetail?.role === UserRoleEnum.TEACHER && (
            <section className={styles.infoCard}>
              <header className={styles.sectionHeader}>
                <div className={styles.sectionTitle}>
                  <span className={styles.sectionIcon}>💰</span>
                  <h2>Tuition Detail</h2>
                </div>
                {update && (
                  <button
                    className={styles.btnGhost}
                    type="button"
                    onClick={(epse) => editPartToUpdateHandler(epse, 3)}
                  >
                    Edit
                  </button>
                )}
              </header>

              {(userDetail.ol_rate ||
                userDetail.sl_rate ||
                userDetail.tl_rate) && (
                <div className={styles.rateTableWrap}>
                  <table className={styles.rateTable}>
                    <thead>
                      <tr>
                        {userDetail.ol_rate && <th>Online (Tk)</th>}
                        {userDetail.sl_rate && <th>Student&apos;s Location (Tk)</th>}
                        {userDetail.tl_rate && <th>Teacher&apos;s Location (Tk)</th>}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        {userDetail.ol_rate && <td>{userDetail.ol_rate}</td>}
                        {userDetail.sl_rate && <td>{userDetail.sl_rate}</td>}
                        {userDetail.tl_rate && <td>{userDetail.tl_rate}</td>}
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              <div className={styles.infoGrid} style={{ marginTop: '1rem' }}>
                {!search && (
                  <div className={styles.infoRow}>
                    <span className={styles.infoLabel}>Available Status</span>
                    <span className={styles.infoValue}>
                      {userDetail?.isAvailable ? 'Available' : 'Not available'}
                    </span>
                  </div>
                )}
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Tuition Place</span>
                  <span className={styles.infoValue}>
                    {locationSelection(userDetail.tutionplace).map((loc, locI) =>
                      locI + 1 !== locationSelection(userDetail.tutionplace).length
                        ? `${loc}, `
                        : loc,
                    )}
                  </span>
                </div>
              </div>
            </section>
          )}

          {/* ═══════════ SUBJECTS & CLASSES ═══════════ */}
          {(userDetail?.role === UserRoleEnum.TEACHER ||
            userDetail?.role === UserRoleEnum.STUDENT) && (
            <section className={styles.infoCard}>
              <header className={styles.sectionHeader}>
                <div className={styles.sectionTitle}>
                  <span className={styles.sectionIcon}>📚</span>
                  <h2>
                    {userDetail.role === UserRoleEnum.TEACHER
                      ? 'Preferred Subjects'
                      : 'Mediums & Class'}
                  </h2>
                </div>
                {update && (
                  <button
                    className={styles.btnGhost}
                    type="button"
                    onClick={(epse) => editPartToUpdateHandler(epse, 1)}
                  >
                    Edit
                  </button>
                )}
              </header>

              {userDetail.role === UserRoleEnum.TEACHER ? (
                <div className={styles.subjectColumns}>
                  {userTuitionmList.length > 0 && (
                    <div>
                      <p className={styles.subSectionLabel}>Tuition Medium</p>
                      <div className={styles.chipGroup}>
                        {userTuitionmList.map((us) => (
                          <span className={styles.chip} key={(us as any)?.id}>
                            {/* @ts-ignore */}
                            {/* {(us as any).name} // temp */}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {userClassTypes.length > 0 && (
                    <div>
                      <p className={styles.subSectionLabel}>Classes</p>
                      <div className={styles.chipGroup}>
                        {userClassTypes.map((uct) => (
                          <span className={styles.chip} key={(uct as any)?.id}>
                            {/* @ts-ignore */}
                            {/* {(uct as any).name} // temp */}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {userSubjects.length > 0 && (
                    <div>
                      <p className={styles.subSectionLabel}>Subjects</p>
                      <div className={styles.chipGroup}>
                        {userSubjects.map((us) => (
                          <span
                            className={`${styles.chip} ${styles.chipAccent}`}
                            key={(us as any)?.id}
                          >
                            {/* @ts-ignore */}
                            {/* {(us as any).name} // temp */}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className={styles.infoGrid}>
                  {userTuitionmList[0] && (
                    <div className={styles.infoRow}>
                      <span className={styles.infoLabel}>Medium</span>
                      <span className={styles.infoValue}>
                        {/* {userTuitionmList[0].name} // temp */}
                      </span>
                    </div>
                  )}
                  {userClassTypes[0] && (
                    <div className={styles.infoRow}>
                      <span className={styles.infoLabel}>Class</span>
                      <span className={styles.infoValue}>
                        {/* {userClassTypes[0].name} // temp */}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* ═══════════ EDUCATIONAL QUALIFICATION ═══════════ */}
          {authUserInfo.id !== null && userDetail.role === UserRoleEnum.TEACHER && (
            <section className={styles.infoCard}>
              <header className={styles.sectionHeader}>
                <div className={styles.sectionTitle}>
                  <span className={styles.sectionIcon}>🎓</span>
                  <h2>Educational Qualification</h2>
                </div>
                {update && (
                  <button
                    className={styles.btnGhost}
                    type="button"
                    onClick={(epse) => editPartToUpdateHandler(epse, 4)}
                  >
                    Edit
                  </button>
                )}
              </header>

              <div className={styles.examGrid}>
                {userExamList.map((uel, idx) => (
                  <div key={idx} className={styles.examCard}>
                    <div className={styles.examCardHeader}>
                      {/* {(uel as any).level} // temp */}
                    </div>
                    <div className={styles.examCardBody}>
                      <div className={styles.examLine}>
                        <span>Major</span>
                        <span>{/* {(uel as any)?.major} // temp */}</span>
                      </div>
                      <div className={styles.examLine}>
                        <span>Institution</span>
                        <span>{/* {(uel as any)?.institution} // temp */}</span>
                      </div>
                      <div className={styles.examLine}>
                        <span>Year</span>
                        <span>
                          {/* {(uel as any).running_study
                            ? 'Running'
                            : (uel as any)?.passing_year} // temp */}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* ═══════════ FEEDBACK ═══════════ */}
          {userDetail.role === UserRoleEnum.TEACHER && userReviews.length > 0 && (
            <section className={styles.infoCard}>
              <header className={styles.sectionHeader}>
                <div className={styles.sectionTitle}>
                  <span className={styles.sectionIcon}>⭐</span>
                  <h2>Feedback</h2>
                </div>
              </header>

              <div className={styles.reviewList}>
                {userReviews.map((ur) => (
                  <div className={styles.reviewItem} key={ur.id}>
                    <div className={styles.reviewStars}>
                      <MakeStar limit={ur.stars} setStars={setStars} />
                    </div>
                    <p className={styles.reviewComment}>{ur.comment}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

export default Detail;