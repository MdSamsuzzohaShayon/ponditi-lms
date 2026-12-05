Following same theme (of home page that I have provided you), create an admin dashboard . 
Use bootstrap classes as much as possible for styling. 
Create proper static typing with type script. 
Make it very responsive for desktop, tablet, and mobile. 
THere will be 4 tabs, 
    1. Medium
    2. CLASS_TYPE
    3. SUBJECT
    4. Users
default will be class type. 

Indeed, I will create 4 pages with same layout of tabs. 
If I click on Medium, it will fetch all Medium items. Here is curl request for fetch all:

```
curl --location 'http://localhost:9000/api/tuitionm/all'
```

response:
```
{
    "tuitionms": []
}
```

Then we will have a delete button to delete a medium:

```
curl --location --request DELETE 'http://localhost:9000/api/tuitionm/delete/1'

```



ANd add tuition medium:

```
curl --location 'http://localhost:9000/api/tuitionm/add' \
--data '{
    "name": "English"
}'

```

Make proper Next.js code (app router) (latest version of next js)
Use axios to make those requests

Repeat all those steps for class types, subject, users. 

Here are some types for reference:

```
import { ISubject } from "./subject";
import { ITuitionm } from "./tuitionm";

export interface IClassType {
    id: number;
    name: string;
    createdAt: string;
    updatedAt: string;
    Tuitionms?: ITuitionm[];
    Subjects?: ISubject[];
}

export interface IClassTypesResponse {
    classTypes: IClassType[];
}


```

subject:

```
import { IClassType } from "./classtype";

export interface ISubject{
    id: number;
    name: string;
    createdAt: string;
    updatedAt: string;
    ClassTypes?: IClassType[];
}


export interface ISubjectsResponse {
  subjects: ISubject[];
}


```


User:

```
// This is same as user
export interface ICustomer {
  /**
   * @info primary key
   */
  id: number;

  /**
   * @info personal
   */
  name?: string;
  password?: string;
  phone?: string;
  image?: string;
  cc?: string; // country code
  email?: string;
  district?: string;
  presentaddress?: string;
  role?: string;

  age?: number;
  gender: string;
  id_proof?: string; // R2 object

  /**
   * @profession (teacher / student)
   */
  profession?: string;
  institution?: string;
  experience?: string;

  /**
   * @auth data fields
   */
  otp?: string;
  isActive: string;
  isVerified: boolean;

  /**
   * @additional
   */
  tutionplace?: string;
  tuitionmedium?: string;
  isAvailable?: boolean;

  /**
   * rates
   */
  tl_rate?: number; // tuition location
  sl_rate?: number; // student location
  ol_rate?: number; // online

  totalHours?: number;

  ref?: number;
}

```

tuitionm:

```
import { IClassType } from "./classtype";

export interface ITuitionm {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
  ClassTypes?: IClassType[];
}

export interface ITuitionmsResponse {
  tuitionms: ITuitionm[];
}

```

Create reuseable components and use them in all 4 pages whenever possible. 
Fetch data from server component, follow latest docs from this page https://nextjs.org/docs/app/getting-started/fetching-data
Make everything better in terms of time and space complexity