export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
// export const BACKEND_URL = 'https://ponditi.com';
// export const BACKEND_URL = 'https://backend.ryansoftbd.com';
// export const BACKEND_URL = 'https://ponditi-api.onrender.com';
/**
 * Gateway port parameter for sandbox preview.
 * When the dev server can't reach localhost:9000 directly, requests are routed
 * through the gateway by appending ?XTransformPort=9000 to the relative path.
 * This is a no-op in production deployments where the backend is on the same host.
 */
export const BACKEND_PORT = '9000';


/**
 * Revalidation window (seconds) for ISR-style caching of admin list endpoints.
 * The admin table data changes on mutation, so we keep this short (60s) and rely
 * on `router.refresh()` to force an immediate refresh after every add/delete.
 */
export const REVALIDATE_INTERVAL_SECONDS = 60;

export const AWS_S3_URL = process.env.NEXT_PUBLIC_AWS_S3_URL;

export const APP_NAME = 'Ponditi';
export const GOOGLE_PLACE_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_PLACE_API_KEY;
export const libraries = ['places'];

export const SEND_CODE = 'SEND_CODE';
export const VERIFY_CODE = 'VERIFY_CODE';
export const REGISTER = 'REGISTER';
export const CLASS_SUB = 'CLASS_SUB';
export const TS_SELECT = 'TS_SELECT'; // teacher student selection


export const adminSidebarList = {
  MEDIUM: 'MEDIUM',
  CLASS_TYPE: 'CLASS_TYPE',
  SUBJECT: 'SUBJECT',
  STUDENT: 'STUDENT',
  USERS: 'USERS',
};

export const userDashboardSidebarList = {
  CLASS_SCHEDULED: 'CLASS_SCHEDULED',
  STUDENT_OR_TEACHER_REQUESTS: 'STUDENT_OR_TEACHER_REQUESTS',
  PROFILE: 'PROFILE',
  REJECTED: 'REJECTED',
};

export const types = {
  ANY: 'ANY',
  ONLINE: 'ONLINE',
  TL: 'TL', // teacher's location
  SL: 'SL', // student's location
};

export const tuitionmediums = {
  BANGLA: 'BANGLA',
  ENGLISH: 'ENGLISH',
  ARABIC: 'ARABIC',
};

export const scheduledclassStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  START_CLASS: 'START_CLASS',
  ANY: 'ANY',
  FINISH_CLASS: 'FINISH_CLASS',
};
