
export interface authDatas {
  userName: string;
  emailId: string;
  password: string;
  confrimPassword: string;
  userData: any;
  singupLoader: boolean,
  navigation?: any
  signinLoader: boolean;
  error: string | null;
  accessToken: string | null;
refreshToken: string | null;
isLoggedIn: boolean
}  

export interface RegisterPayload {
  userName: string;
  emailId: string;
  password: string;
}

export interface LoginPayload {
  emailId: string;
  password: string;
  navigate?:any
}
