import { cookies } from 'next/headers'
import UserContent from './UserContent';
import { TOKEN_COOKIE_NAME } from '@/utils/constants';
import { decodeAuthToken } from '@/utils/auth';

async function UserProvider({ children }: { children: React.ReactNode }) {

    const cookieStore = await cookies()
    const token = cookieStore.get(TOKEN_COOKIE_NAME)?.value
    const user = decodeAuthToken(token)

    return (
        <UserContent user={user} children={children} />
    )
}

export default UserProvider;